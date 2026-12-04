import { computed, ref } from "vue";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  BADGES_CATALOG,
  HEURISTICS_DATA,
  MISSIONS_DATA,
  getMissionsByTopic,
} from "@/data/missionsData";

const USER_ID_STORAGE_KEY = "heurilab_user_id";
const SESSION_TOKEN_STORAGE_KEY = "heurilab_session_token";
const FALLBACK_USERS_KEY = "heurilab_fallback_users";
const FALLBACK_LOGS_KEY = "heurilab_fallback_logs";
const FALLBACK_SURVEYS_KEY = "heurilab_fallback_surveys";

// State singleton reaktif global agar konsisten di Navbar, HomeView, ArenaView, & LeaderboardView
const currentUser = ref(null);
const missionLogs = ref([]);
const isLoadingSession = ref(true);
const showGuestLoginModal = ref(false);
const hasSubmittedSurvey = ref(false);
const isFallbackMode = ref(!isSupabaseConfigured);
const sessionInitialized = ref(false);
const sessionNotice = ref("");

// State Mode Kuis Tantangan (10 Soal Acak Terstruktur — Gamifikasi Zero-Grind)
const challengeQueue = ref([]);
const currentChallengeIndex = ref(0);
const sessionLives = ref(3);
const sessionXp = ref(0);
const sessionStartTime = ref(null);
const sessionFirstTryCount = ref(0);
const sessionCompletedCount = ref(0);
const sessionFinished = ref(false);
const newlyUnlockedBadges = ref([]);
const toastBadgeQueue = ref([]);
const guestBadges = ref([]);
const guestScore = ref(0);

/**
 * Sanitasi Nama Panggilan / Alias tamu:
 * - Hapus tag HTML/script
 * - Hapus karakter berbahaya (< > " ' ` & / \) dan karakter kontrol
 * - Trim spasi berlebih dan batasi maksimal 25 karakter
 */
export function sanitizeAlias(rawInput) {
  if (typeof rawInput !== "string") return "";
  return rawInput
    .replace(/<[^>]*>/g, "")
    .replace(/[<>"'`&/\\]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 25);
}

export function sanitizePin(rawPin) {
  if (typeof rawPin !== "string") return "";
  return rawPin.replace(/\D/g, "").slice(0, 6);
}

function generateLocalUuid() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function readLocalJson(key, defaultValue) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function writeLocalJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan kuota penuh secara aman
  }
}

function normalizeBadges(rawBadges) {
  return Array.isArray(rawBadges) ? rawBadges : [];
}

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function calculateDynamicXp({ attempts = 1, livesRemaining = 0 }) {
  const safeAttempts = Math.max(1, Number(attempts) || 1);
  const baseXp = safeAttempts === 1 ? 100 : safeAttempts === 2 ? 60 : 30;
  const survivalBonus = livesRemaining > 0 ? 20 : 0;
  return baseXp + survivalBonus;
}

function enqueueBadgeToasts(badgeIds) {
  for (const id of badgeIds) {
    const meta = BADGES_CATALOG.find((b) => b.id === id);
    if (!meta) continue;
    if (!toastBadgeQueue.value.some((item) => item.id === id)) {
      toastBadgeQueue.value = [
        ...toastBadgeQueue.value,
        {
          id: meta.id,
          name: meta.name,
          description: meta.description,
          icon: meta.icon,
          colorBg: meta.colorBg,
          colorAccent: meta.colorAccent,
        },
      ];
    }
  }
}

function shouldFallbackFromSupabaseError(error) {
  if (!error) return false;
  const msg = `${error.message || ""} ${error.details || ""}`.toLowerCase();
  return (
    msg.includes("failed to fetch") ||
    msg.includes("fetch") ||
    msg.includes("network") ||
    msg.includes("invalid api key") ||
    msg.includes("jwt") ||
    msg.includes("apikey")
  );
}

export function useGameSession() {
  const completedHeuristicCodes = computed(() => {
    const set = new Set();
    for (const log of missionLogs.value) {
      if (log.is_correct && log.heuristic_code) {
        set.add(log.heuristic_code);
      }
    }
    return Array.from(set);
  });

  const heuristicMasteryMap = computed(() => {
    const map = {};
    for (const h of HEURISTICS_DATA) {
      const topicMissions = getMissionsByTopic(h.number);
      if (topicMissions.length === 0) {
        map[h.missionCode] = 0;
        continue;
      }
      const doneInTopic = topicMissions.filter((m) =>
        completedHeuristicCodes.value.includes(m.missionCode),
      ).length;
      map[h.missionCode] = Math.round(
        (doneInTopic / topicMissions.length) * 100,
      );
    }
    return map;
  });

  const completedCount = computed(() => {
    return HEURISTICS_DATA.filter(
      (h) => (heuristicMasteryMap.value[h.missionCode] ?? 0) === 100,
    ).length;
  });

  const userBadges = computed(() =>
    currentUser.value
      ? normalizeBadges(currentUser.value.badges)
      : guestBadges.value,
  );
  const totalScore = computed(() =>
    currentUser.value ? (currentUser.value.total_score ?? 0) : guestScore.value,
  );

  const recommendedNextHeuristic = computed(() => {
    const incomplete = HEURISTICS_DATA.filter(
      (h) => (heuristicMasteryMap.value[h.missionCode] ?? 0) < 100,
    );
    if (incomplete.length === 0) {
      return HEURISTICS_DATA.find((h) => h.isFocus) || HEURISTICS_DATA[0];
    }
    const focusIncomplete = incomplete.find((h) => h.isFocus);
    return focusIncomplete || incomplete[0];
  });

  async function initSession(force = false) {
    if (sessionInitialized.value && !force) return;
    sessionInitialized.value = true;
    isLoadingSession.value = true;
    sessionNotice.value = "";

    const storedUserId = localStorage.getItem(USER_ID_STORAGE_KEY);
    const storedToken = localStorage.getItem(SESSION_TOKEN_STORAGE_KEY);

    if (!storedUserId) {
      localStorage.removeItem(SESSION_TOKEN_STORAGE_KEY);
      currentUser.value = null;
      missionLogs.value = [];
      showGuestLoginModal.value = true;
      isLoadingSession.value = false;
      return;
    }

    if (supabase && !isFallbackMode.value) {
      if (!storedToken) {
        localStorage.removeItem(USER_ID_STORAGE_KEY);
        currentUser.value = null;
        missionLogs.value = [];
        sessionNotice.value =
          "Keamanan sesi diperbarui. Silakan masuk kembali dengan username & PIN Kamu.";
        showGuestLoginModal.value = true;
        isLoadingSession.value = false;
        return;
      }

      try {
        const { data: userRow, error: userError } = await supabase
          .from("users")
          .select("id, name, total_score, badges, created_at")
          .eq("id", storedUserId)
          .maybeSingle();

        if (userError) {
          if (shouldFallbackFromSupabaseError(userError)) {
            isFallbackMode.value = true;
          } else {
            throw userError;
          }
        } else if (!userRow) {
          // Edge-case penting: ID tersimpan di localStorage sudah tidak ada di Supabase
          // (misalnya dihapus manual oleh admin di Supabase Table Editor)
          localStorage.removeItem(USER_ID_STORAGE_KEY);
          currentUser.value = null;
          missionLogs.value = [];
          showGuestLoginModal.value = true;
          isLoadingSession.value = false;
          return;
        } else {
          currentUser.value = {
            ...userRow,
            badges: normalizeBadges(userRow.badges),
          };

          const { data: logsData, error: logsError } = await supabase
            .from("mission_logs")
            .select(
              "id, user_id, heuristic_code, is_correct, attempts, time_spent_seconds, created_at",
            )
            .eq("user_id", storedUserId)
            .order("created_at", { ascending: false });

          if (!logsError && Array.isArray(logsData)) {
            missionLogs.value = logsData;
          }

          showGuestLoginModal.value = false;
          isLoadingSession.value = false;
          return;
        }
      } catch {
        isFallbackMode.value = true;
      }
    }

    // Mode Fallback Aman (localStorage) jika .env belum diisi atau Supabase tidak terjangkau
    const localUsers = readLocalJson(FALLBACK_USERS_KEY, []);
    const matchedLocal = localUsers.find((u) => u.id === storedUserId);

    if (!matchedLocal) {
      localStorage.removeItem(USER_ID_STORAGE_KEY);
      currentUser.value = null;
      missionLogs.value = [];
      showGuestLoginModal.value = true;
      isLoadingSession.value = false;
      return;
    }

    currentUser.value = {
      ...matchedLocal,
      badges: normalizeBadges(matchedLocal.badges),
    };
    const allLocalLogs = readLocalJson(FALLBACK_LOGS_KEY, []);
    missionLogs.value = allLocalLogs.filter((l) => l.user_id === storedUserId);
    showGuestLoginModal.value = false;
    isLoadingSession.value = false;
  }

  async function loadLogsForUser(userId) {
    if (supabase && !isFallbackMode.value) {
      const { data: logsData, error: logsError } = await supabase
        .from("mission_logs")
        .select(
          "id, user_id, heuristic_code, is_correct, attempts, time_spent_seconds, created_at",
        )
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (!logsError && Array.isArray(logsData)) {
        missionLogs.value = logsData;
        return;
      }
    }
    const allLocalLogs = readLocalJson(FALLBACK_LOGS_KEY, []);
    missionLogs.value = allLocalLogs.filter((l) => l.user_id === userId);
  }

  async function registerGuest(rawName, rawPin) {
    const cleanName = sanitizeAlias(rawName);
    const cleanPin = sanitizePin(rawPin);

    if (!cleanName) {
      return {
        ok: false,
        error: "Nama panggilan wajib diisi (1–25 karakter).",
      };
    }
    if (cleanPin.length < 4 || cleanPin.length > 6) {
      return { ok: false, error: "PIN keamanan wajib terdiri dari 4–6 angka." };
    }

    if (supabase && !isFallbackMode.value) {
      try {
        const { data, error } = await supabase.rpc("register_user_with_pin", {
          p_name: cleanName,
          p_pin: cleanPin,
        });

        if (error) {
          if (shouldFallbackFromSupabaseError(error)) {
            isFallbackMode.value = true;
          } else if (
            (error.message || "").includes("USERNAME_TAKEN") ||
            error.code === "23505"
          ) {
            return {
              ok: false,
              error:
                'Username sudah dipakai. Gunakan tab "Masuk Akun" atau pilih nama lain.',
            };
          } else {
            return {
              ok: false,
              error: "Gagal mendaftarkan akun. Silakan coba lagi.",
            };
          }
        } else {
          const userRow = Array.isArray(data) ? data[0] : data;
          if (userRow) {
            const { session_token: sessionToken, ...publicUser } = userRow;
            localStorage.setItem(USER_ID_STORAGE_KEY, publicUser.id);
            if (sessionToken) {
              localStorage.setItem(SESSION_TOKEN_STORAGE_KEY, sessionToken);
            }
            currentUser.value = {
              ...publicUser,
              badges: normalizeBadges(publicUser.badges),
            };
            missionLogs.value = [];
            showGuestLoginModal.value = false;
            return { ok: true, user: currentUser.value };
          }
        }
      } catch {
        isFallbackMode.value = true;
      }
    }

    // Simpan ke fallback localStorage jika Supabase belum aktif
    const localUsers = readLocalJson(FALLBACK_USERS_KEY, []);
    const duplicate = localUsers.some(
      (u) => u.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (duplicate) {
      return {
        ok: false,
        error:
          'Username sudah dipakai. Gunakan tab "Masuk Akun" atau pilih nama lain.',
      };
    }

    const newUser = {
      id: generateLocalUuid(),
      name: cleanName,
      pin: cleanPin,
      total_score: 0,
      badges: [],
      created_at: new Date().toISOString(),
    };

    localUsers.push(newUser);
    writeLocalJson(FALLBACK_USERS_KEY, localUsers);
    localStorage.setItem(USER_ID_STORAGE_KEY, newUser.id);

    currentUser.value = newUser;
    missionLogs.value = [];
    showGuestLoginModal.value = false;
    return { ok: true, user: newUser };
  }

  async function loginWithPin(rawName, rawPin) {
    const cleanName = sanitizeAlias(rawName);
    const cleanPin = sanitizePin(rawPin);

    if (!cleanName) {
      return { ok: false, error: "Masukkan username Kamu." };
    }
    if (cleanPin.length < 4 || cleanPin.length > 6) {
      return { ok: false, error: "Masukkan PIN 4–6 angka." };
    }

    if (supabase && !isFallbackMode.value) {
      try {
        const { data, error } = await supabase.rpc("login_user_with_pin", {
          p_name: cleanName,
          p_pin: cleanPin,
        });

        if (error) {
          if (shouldFallbackFromSupabaseError(error)) {
            isFallbackMode.value = true;
          } else {
            return { ok: false, error: "Username atau PIN tidak sesuai." };
          }
        } else {
          const userRow = Array.isArray(data) ? data[0] : data;
          if (!userRow) {
            return { ok: false, error: "Username atau PIN tidak sesuai." };
          }

          const { session_token: sessionToken, ...publicUser } = userRow;
          localStorage.setItem(USER_ID_STORAGE_KEY, publicUser.id);
          if (sessionToken) {
            localStorage.setItem(SESSION_TOKEN_STORAGE_KEY, sessionToken);
          }
          currentUser.value = {
            ...publicUser,
            badges: normalizeBadges(publicUser.badges),
          };
          await loadLogsForUser(publicUser.id);
          showGuestLoginModal.value = false;
          return { ok: true, user: currentUser.value };
        }
      } catch {
        isFallbackMode.value = true;
      }
    }

    // Fallback localStorage login
    const localUsers = readLocalJson(FALLBACK_USERS_KEY, []);
    const matched = localUsers.find(
      (u) =>
        u.name.trim().toLowerCase() === cleanName.toLowerCase() &&
        u.pin === cleanPin,
    );
    if (!matched) {
      return { ok: false, error: "Username atau PIN tidak sesuai." };
    }

    localStorage.setItem(USER_ID_STORAGE_KEY, matched.id);
    currentUser.value = {
      ...matched,
      badges: normalizeBadges(matched.badges),
    };
    await loadLogsForUser(matched.id);
    showGuestLoginModal.value = false;
    return { ok: true, user: currentUser.value };
  }

  function logoutSession() {
    localStorage.removeItem(USER_ID_STORAGE_KEY);
    localStorage.removeItem(SESSION_TOKEN_STORAGE_KEY);
    currentUser.value = null;
    missionLogs.value = [];
    hasSubmittedSurvey.value = false;
    showGuestLoginModal.value = true;
  }

  /**
   * A. Generator Sesi 10 Soal (Stratified Random):
   * Memilih tepat 1 soal acak dari setiap heuristik #01–#10, lalu mengacak urutannya.
   */
  function startChallengeSession() {
    const pickedCodes = [];
    for (const h of HEURISTICS_DATA) {
      const topicMissions = getMissionsByTopic(h.number);
      if (topicMissions.length > 0) {
        const randomMission =
          topicMissions[Math.floor(Math.random() * topicMissions.length)];
        pickedCodes.push(randomMission.missionCode);
      }
    }

    challengeQueue.value = shuffleArray(pickedCodes);
    currentChallengeIndex.value = 0;
    sessionLives.value = 3;
    sessionXp.value = 0;
    sessionStartTime.value = Date.now();
    sessionFirstTryCount.value = 0;
    sessionCompletedCount.value = 0;
    sessionFinished.value = false;
    newlyUnlockedBadges.value = [];

    return challengeQueue.value;
  }

  /**
   * B. Mekanika Soft-Life: kurangi nyawa minimal 0 tanpa Game Over / Permadeath.
   */
  function deductSessionLife() {
    sessionLives.value = Math.max(0, sessionLives.value - 1);
    return sessionLives.value;
  }

  function advanceChallengeIndex() {
    if (currentChallengeIndex.value < challengeQueue.value.length - 1) {
      currentChallengeIndex.value += 1;
      return true;
    }
    return false;
  }

  function dismissToastBadge(badgeId) {
    toastBadgeQueue.value = toastBadgeQueue.value.filter(
      (item) => item.id !== badgeId,
    );
  }

  /**
   * D. Evaluasi Otomatis 6 Badges Instan (Zero-Grind).
   */
  function evaluateBadges(missionResult = {}) {
    const {
      heuristicCode = "",
      heuristicNumber = "",
      isCorrect = false,
      attempts = 1,
      timeSpentSeconds = 0,
      isChallengeComplete = false,
      remainingLives = sessionLives.value,
    } = missionResult;

    const resolvedHeuristicNumber =
      heuristicNumber ||
      MISSIONS_DATA.find((m) => m.missionCode === heuristicCode)
        ?.heuristicNumber ||
      "";

    const existingOwned = new Set(userBadges.value);
    const earnedNow = [];

    const tryUnlock = (id, condition) => {
      if (condition && !existingOwned.has(id)) {
        existingOwned.add(id);
        earnedNow.push(id);
      }
    };

    tryUnlock("inspektur_pemula", Boolean(isCorrect));
    tryUnlock(
      "error_preventer",
      Boolean(isCorrect) && resolvedHeuristicNumber === "05" && attempts === 1,
    );
    tryUnlock(
      "sharp_mind",
      Boolean(isCorrect) && resolvedHeuristicNumber === "06" && attempts === 1,
    );
    tryUnlock(
      "mata_elang",
      Boolean(isCorrect) && Number(timeSpentSeconds) < 30,
    );
    tryUnlock("ux_inspector", Boolean(isChallengeComplete));
    tryUnlock(
      "tanpa_celah",
      Boolean(isChallengeComplete) && remainingLives === 3,
    );

    if (earnedNow.length > 0) {
      const mergedSessionNew = Array.from(
        new Set([...newlyUnlockedBadges.value, ...earnedNow]),
      );
      newlyUnlockedBadges.value = mergedSessionNew;
      enqueueBadgeToasts(earnedNow);
    }

    return {
      allBadges: Array.from(existingOwned),
      unlockedNow: earnedNow,
    };
  }

  async function persistUserProgress({ nextScore, nextBadges }) {
    if (!currentUser.value) {
      guestScore.value = nextScore;
      guestBadges.value = nextBadges;
      return;
    }

    if (supabase && !isFallbackMode.value) {
      try {
        const { error } = await supabase
          .from("users")
          .update({
            total_score: nextScore,
            badges: nextBadges,
          })
          .eq("id", currentUser.value.id);

        if (error && shouldFallbackFromSupabaseError(error)) {
          isFallbackMode.value = true;
        }
      } catch {
        isFallbackMode.value = true;
      }
    }

    if (isFallbackMode.value) {
      const localUsers = readLocalJson(FALLBACK_USERS_KEY, []);
      const idx = localUsers.findIndex((u) => u.id === currentUser.value.id);
      if (idx !== -1) {
        localUsers[idx] = {
          ...localUsers[idx],
          total_score: nextScore,
          badges: nextBadges,
        };
        writeLocalJson(FALLBACK_USERS_KEY, localUsers);
      }
    }

    currentUser.value = {
      ...currentUser.value,
      total_score: nextScore,
      badges: nextBadges,
    };
  }

  function mapBadgeIdsToMetadata(ids = []) {
    return normalizeBadges(ids)
      .map((id) => BADGES_CATALOG.find((b) => b.id === id))
      .filter(Boolean)
      .map((meta) => ({
        id: meta.id,
        name: meta.name,
        description: meta.description,
        icon: meta.icon,
        colorBg: meta.colorBg,
        colorAccent: meta.colorAccent,
      }));
  }

  async function submitMissionCompletion({
    heuristicCode,
    selectedElementId,
    selectedReasonId,
    attempts = 1,
    timeSpentSeconds = 0,
    mode = "practice",
    livesRemaining = sessionLives.value,
  }) {
    const safeAttempts = Math.max(1, Number(attempts) || 1);
    const safeSeconds = Math.max(0, Math.round(Number(timeSpentSeconds) || 0));
    const alreadyCompleted =
      completedHeuristicCodes.value.includes(heuristicCode);
    const isChallengeMode = mode === "challenge";

    if (supabase && !isFallbackMode.value) {
      const sessionToken = localStorage.getItem(SESSION_TOKEN_STORAGE_KEY);

      if (currentUser.value && sessionToken) {
        const { data, error } = await supabase.rpc("submit_mission_attempt", {
          p_user_id: currentUser.value.id,
          p_session_token: sessionToken,
          p_heuristic_code: heuristicCode,
          p_selected_element_id: selectedElementId || "",
          p_selected_reason_id: selectedReasonId || "",
          p_attempts: safeAttempts,
          p_time_spent_seconds: safeSeconds,
          p_mode: mode,
          p_lives_remaining: livesRemaining,
        });

        if (error) {
          if ((error.message || "").includes("INVALID_SESSION")) {
            logoutSession();
            sessionNotice.value =
              "Keamanan sesi diperbarui. Silakan masuk kembali dengan username & PIN Kamu.";
            return {
              isCorrect: false,
              isElementCorrect: false,
              isReasonCorrect: false,
              sessionExpired: true,
              pointsEarned: 0,
              alreadyCompleted: false,
              newlyUnlockedBadges: [],
            };
          }
          throw error;
        }

        const isCorrect = Boolean(data?.is_correct);
        const isElementCorrect = Boolean(data?.is_element_correct);
        const isReasonCorrect = Boolean(data?.is_reason_correct);
        const pointsEarned = Number(data?.xp_earned || 0);
        const unlockedObjects = mapBadgeIdsToMetadata(
          data?.unlocked_badges || [],
        );

        if (isCorrect) {
          if (isChallengeMode) {
            sessionXp.value += pointsEarned;
            sessionCompletedCount.value += 1;
            if (safeAttempts === 1) {
              sessionFirstTryCount.value += 1;
            }
          }

          if (data?.log_row) {
            missionLogs.value = [data.log_row, ...missionLogs.value];
          }

          currentUser.value = {
            ...currentUser.value,
            total_score: Number(data?.total_score ?? totalScore.value),
            badges: normalizeBadges(data?.badges),
          };

          if (unlockedObjects.length > 0) {
            newlyUnlockedBadges.value = [
              ...newlyUnlockedBadges.value,
              ...unlockedObjects,
            ];
          }
        }

        return {
          isCorrect,
          isElementCorrect,
          isReasonCorrect,
          pointsEarned,
          alreadyCompleted: !isChallengeMode && data?.is_first_clear === false,
          newlyUnlockedBadges: unlockedObjects,
        };
      }

      // Mode Tamu (tanpa akun): verifikasi jawaban via server RPC tanpa simpan ke DB
      const { data: guestData, error: guestError } = await supabase.rpc(
        "verify_guest_attempt",
        {
          p_heuristic_code: heuristicCode,
          p_selected_element_id: selectedElementId || "",
          p_selected_reason_id: selectedReasonId || "",
        },
      );

      if (guestError) {
        throw guestError;
      }

      const isCorrect = Boolean(guestData?.is_correct);
      const isElementCorrect = Boolean(guestData?.is_element_correct);
      const isReasonCorrect = Boolean(guestData?.is_reason_correct);

      if (!isCorrect) {
        return {
          isCorrect: false,
          isElementCorrect,
          isReasonCorrect,
          pointsEarned: 0,
          alreadyCompleted: false,
          newlyUnlockedBadges: [],
        };
      }

      const pointsEarned =
        isChallengeMode || !alreadyCompleted
          ? calculateDynamicXp({ attempts: safeAttempts, livesRemaining })
          : 0;

      const missionMeta = MISSIONS_DATA.find(
        (m) => m.missionCode === heuristicCode,
      );
      const { allBadges: nextBadges, unlockedNow } = evaluateBadges({
        heuristicCode,
        heuristicNumber: missionMeta?.heuristicNumber || "",
        isCorrect: true,
        attempts: safeAttempts,
        timeSpentSeconds: safeSeconds,
      });

      if (isChallengeMode) {
        sessionXp.value += pointsEarned;
        sessionCompletedCount.value += 1;
        if (safeAttempts === 1) {
          sessionFirstTryCount.value += 1;
        }
      }

      missionLogs.value = [
        {
          id: generateLocalUuid(),
          user_id: "guest",
          heuristic_code: heuristicCode,
          is_correct: true,
          attempts: safeAttempts,
          time_spent_seconds: safeSeconds,
          created_at: new Date().toISOString(),
        },
        ...missionLogs.value,
      ];

      guestScore.value = totalScore.value + pointsEarned;
      guestBadges.value = nextBadges;

      return {
        isCorrect: true,
        isElementCorrect: true,
        isReasonCorrect: true,
        pointsEarned,
        alreadyCompleted: !isChallengeMode && alreadyCompleted,
        newlyUnlockedBadges: unlockedNow,
      };
    }

    // Mode fallback offline tanpa Supabase: kunci jawaban tidak tersedia di client
    return {
      isCorrect: false,
      isElementCorrect: false,
      isReasonCorrect: false,
      offlineError: true,
      pointsEarned: 0,
      alreadyCompleted: false,
      newlyUnlockedBadges: [],
    };
  }

  /**
   * Evaluasi akhir setelah soal ke-10 Mode Tantangan selesai:
   * Cek badge `ux_inspector` & `tanpa_celah`, lalu sinkronkan ke Supabase / localStorage.
   */
  async function finalizeChallengeSession() {
    if (sessionFinished.value) {
      const elapsedMs = sessionStartTime.value
        ? Date.now() - sessionStartTime.value
        : 0;
      return {
        totalDurationSeconds: Math.max(1, Math.round(elapsedMs / 1000)),
        unlockedEndBadges: [],
      };
    }

    sessionFinished.value = true;
    let unlockedEndBadges = [];

    if (currentUser.value && supabase && !isFallbackMode.value) {
      const sessionToken = localStorage.getItem(SESSION_TOKEN_STORAGE_KEY);
      if (sessionToken) {
        try {
          const { data, error } = await supabase.rpc(
            "finalize_challenge_session_rpc",
            {
              p_user_id: currentUser.value.id,
              p_session_token: sessionToken,
              p_remaining_lives: sessionLives.value,
            },
          );
          if (!error && data) {
            currentUser.value = {
              ...currentUser.value,
              badges: normalizeBadges(data.badges),
            };
            unlockedEndBadges = mapBadgeIdsToMetadata(
              data.unlocked_badges || [],
            );
            if (unlockedEndBadges.length > 0) {
              newlyUnlockedBadges.value = [
                ...newlyUnlockedBadges.value,
                ...unlockedEndBadges,
              ];
            }
          }
        } catch {
          // Abaikan error non-kritis saat finalisasi badge akhir sesi
        }
      }
    } else {
      const { allBadges: nextBadges, unlockedNow } = evaluateBadges({
        isChallengeComplete: true,
        remainingLives: sessionLives.value,
      });
      unlockedEndBadges = unlockedNow;
      if (unlockedNow.length > 0) {
        await persistUserProgress({
          nextScore: totalScore.value,
          nextBadges,
        });
      }
    }

    const elapsedMs = sessionStartTime.value
      ? Date.now() - sessionStartTime.value
      : 0;
    return {
      totalDurationSeconds: Math.max(1, Math.round(elapsedMs / 1000)),
      unlockedEndBadges,
    };
  }

  async function fetchClassLeaderboard() {
    let dbUsers = [];

    if (supabase && !isFallbackMode.value) {
      try {
        const { data, error } = await supabase
          .from("users")
          .select("id, name, total_score, badges, created_at")
          .order("total_score", { ascending: false })
          .limit(50);

        if (!error && Array.isArray(data)) {
          dbUsers = data;
        } else if (error && shouldFallbackFromSupabaseError(error)) {
          isFallbackMode.value = true;
        }
      } catch {
        isFallbackMode.value = true;
      }
    }

    if (isFallbackMode.value) {
      dbUsers = readLocalJson(FALLBACK_USERS_KEY, []);
    }

    const merged = dbUsers.map((u) => ({
      id: u.id,
      name: u.name,
      total_score: Number(u.total_score) || 0,
      badges: normalizeBadges(u.badges),
      isSample: false,
    }));

    // Pastikan user aktif tampil dengan nilai terkini
    if (
      currentUser.value &&
      !merged.some((u) => u.id === currentUser.value.id)
    ) {
      merged.push({
        id: currentUser.value.id,
        name: currentUser.value.name,
        total_score: Number(currentUser.value.total_score) || 0,
        badges: normalizeBadges(currentUser.value.badges),
        isSample: false,
      });
    }

    const activeId = currentUser.value?.id;
    return merged
      .sort((a, b) => b.total_score - a.total_score)
      .map((entry, index) => {
        const maxTotalScore = Math.max(100, MISSIONS_DATA.length * 100);
        const estimatedMastery = Math.min(
          100,
          Math.round((entry.total_score / maxTotalScore) * 100),
        );
        const isCurrentUser = Boolean(activeId && entry.id === activeId);
        const currentUserMastery = Math.round(
          (completedHeuristicCodes.value.length /
            Math.max(1, MISSIONS_DATA.length)) *
            100,
        );
        const masteryPercent = isCurrentUser
          ? currentUserMastery
          : estimatedMastery;

        return {
          ...entry,
          rank: index + 1,
          isCurrentUser,
          masteryPercent,
        };
      });
  }

  function clampLikert(val) {
    const num = Math.round(Number(val));
    if (!Number.isFinite(num)) return 3;
    return Math.min(5, Math.max(1, num));
  }

  async function checkUserSurveyStatus() {
    const activeUserId = currentUser.value?.id || "guest";
    const localSurveys = readLocalJson(FALLBACK_SURVEYS_KEY, []);
    const foundLocal = localSurveys.some(
      (s) => String(s.user_id || "guest") === String(activeUserId),
    );
    if (foundLocal) {
      hasSubmittedSurvey.value = true;
      return true;
    }

    if (currentUser.value?.id && supabase && !isFallbackMode.value) {
      try {
        const { data, error } = await supabase
          .from("survey_responses")
          .select("id")
          .eq("user_id", currentUser.value.id)
          .limit(1);
        if (!error && Array.isArray(data) && data.length > 0) {
          hasSubmittedSurvey.value = true;
          return true;
        }
      } catch {
        // Biarkan tetap false jika pengecekan gagal
      }
    }

    hasSubmittedSurvey.value = false;
    return false;
  }

  async function submitSurvey(payload = {}) {
    const cleanRow = {
      user_id: currentUser.value?.id || null,
      q1_ease_ui: clampLikert(payload.q1_ease_ui),
      q2_ease_flagging: clampLikert(payload.q2_ease_flagging),
      q3_utility_learning: clampLikert(payload.q3_utility_learning),
      q4_utility_h5_h6: clampLikert(payload.q4_utility_h5_h6),
      q5_gamification_motivation: clampLikert(
        payload.q5_gamification_motivation,
      ),
      q6_intention_recommend: clampLikert(payload.q6_intention_recommend),
      feedback_note: String(payload.feedback_note || "")
        .trim()
        .slice(0, 200),
      extra_data:
        payload.extra_data && typeof payload.extra_data === "object"
          ? payload.extra_data
          : {},
    };

    let savedToSupabase = false;
    if (supabase && !isFallbackMode.value) {
      try {
        const { error } = await supabase
          .from("survey_responses")
          .insert(cleanRow);
        if (!error) {
          savedToSupabase = true;
        } else if (shouldFallbackFromSupabaseError(error)) {
          isFallbackMode.value = true;
        }
      } catch {
        isFallbackMode.value = true;
      }
    }

    const localSurveys = readLocalJson(FALLBACK_SURVEYS_KEY, []);
    localSurveys.unshift({
      id: generateLocalUuid(),
      ...cleanRow,
      user_id: cleanRow.user_id || "guest",
      created_at: new Date().toISOString(),
    });
    writeLocalJson(FALLBACK_SURVEYS_KEY, localSurveys);
    hasSubmittedSurvey.value = true;

    return { ok: true, savedToSupabase };
  }

  function openGuestModal() {
    showGuestLoginModal.value = true;
  }

  function closeGuestModal() {
    showGuestLoginModal.value = false;
  }

  return {
    currentUser,
    missionLogs,
    isLoadingSession,
    showGuestLoginModal,
    isFallbackMode,
    sessionNotice,
    hasSubmittedSurvey,
    completedHeuristicCodes,
    completedCount,
    heuristicMasteryMap,
    userBadges,
    totalScore,
    recommendedNextHeuristic,
    // State & fungsi Mode Tantangan (Zero-Grind)
    challengeQueue,
    currentChallengeIndex,
    sessionLives,
    sessionXp,
    sessionStartTime,
    sessionFirstTryCount,
    sessionCompletedCount,
    sessionFinished,
    newlyUnlockedBadges,
    toastBadgeQueue,
    startChallengeSession,
    deductSessionLife,
    advanceChallengeIndex,
    evaluateBadges,
    finalizeChallengeSession,
    dismissToastBadge,
    initSession,
    registerGuest,
    loginWithPin,
    logoutSession,
    submitMissionCompletion,
    checkUserSurveyStatus,
    submitSurvey,
    fetchClassLeaderboard,
    openGuestModal,
    closeGuestModal,
    sanitizeAlias,
    sanitizePin,
  };
}
