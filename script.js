// ==========================================
// 5주차: 소식 받기 실시간 폼 피드백 기능
// ==========================================

const serviceName = "초록달력";
let isSubscribed = false;

const subscribeForm = document.querySelector("#subscribeForm");
const emailInput = document.querySelector("#email");
const submitButton = document.querySelector("#submitButton");
const formMessage = document.querySelector("#formMessage");

function makeFeedbackMessage(email, subscribed) {
  if (subscribed === true) {
    return `${email}으로 ${serviceName} 물주기 알림 신청이 완료되었습니다!`;
  }
  return "이메일 주소를 입력해 주세요.";
}

function handleSubscribe(event) {
  event.preventDefault();

  const emailValue = emailInput.value.trim();

  if (emailValue === "") {
    isSubscribed = false;
    formMessage.textContent = makeFeedbackMessage(emailValue, isSubscribed);
    formMessage.classList.remove("is-saved");
    formMessage.classList.add("is-error");
    emailInput.focus();
    return;
  }

  isSubscribed = true;
  formMessage.textContent = makeFeedbackMessage(emailValue, isSubscribed);
  formMessage.classList.remove("is-error");
  formMessage.classList.add("is-saved");

  submitButton.textContent = "신청 완료";
  submitButton.disabled = true;
  emailInput.disabled = true;
}

if (subscribeForm) {
  subscribeForm.addEventListener("submit", handleSubscribe);
}

// ==========================================
// 6주차: 이벤트(click, input, change)와 동적 UI
// ==========================================

// 1. 단일 요소 선택
const themeButton = document.querySelector("#themeButton");
const userNameInput = document.querySelector("#userName");
const userNameCount = document.querySelector("#userNameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const agreeMessage = document.querySelector("#agreeMessage");
const startButton = document.querySelector("#startButton");

// 2. click 이벤트: 테마 및 버튼 텍스트 전환
function handleThemeClick() {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark
    ? "밝은 테마로 바꾸기"
    : "어두운 테마로 바꾸기";
}

// 3. input 이벤트: 이름 입력 실시간 글자 수 반영
function handleUserNameInput() {
  const currentLength = userNameInput.value.length;
  userNameCount.textContent = currentLength + " / 10";
}

// 4. change 이벤트: 동의 체크박스 상태에 따른 문구, 스타일, 버튼 제어
function handleAgreeChange() {
  const agreed = agreeCheck.checked;
  startButton.disabled = !agreed;
  agreeMessage.textContent = agreed
    ? "확인이 완료되었습니다. 서비스를 시작할 수 있습니다."
    : "안내 확인 후 서비스를 시작할 수 있습니다.";
  agreeMessage.classList.toggle("is-ready", agreed);
}

if (themeButton) {
  themeButton.addEventListener("click", handleThemeClick);
}

if (userNameInput) {
  userNameInput.addEventListener("input", handleUserNameInput);
}

if (agreeCheck) {
  agreeCheck.addEventListener("change", handleAgreeChange);
}

if (startButton) {
  startButton.addEventListener("click", function () {
    // 7주차: 단순 alert 대신 단계별 사용자 흐름(#plantFlow)으로 진입하도록 연결합니다.
    if (plantFlow) {
      plantFlow.hidden = false;
      showPlantStep(1);

      // 6주차에서 입력한 반려식물 애칭/이름이 있다면 1단계 식물 이름에 자동 반영
      const name = userNameInput ? userNameInput.value.trim() : "";
      if (name && plantName && !plantName.value) {
        plantName.value = name;
      }

      plantFlow.scrollIntoView({ behavior: "smooth" });
      plantName.focus();
    }
  });
}

// 5. 탭 UI: querySelectorAll, forEach, data-* 속성 활용
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTabsAndPanels() {
  tabs.forEach(function (tab) {
    tab.classList.remove("is-active");
    tab.setAttribute("aria-selected", "false");
  });

  panels.forEach(function (panel) {
    panel.classList.remove("is-active");
    panel.hidden = true;
  });
}

function activateTab(clickedTab) {
  const targetSelector = clickedTab.dataset.target;
  const targetPanel = document.querySelector(targetSelector);
  if (!targetPanel) return;

  clickedTab.classList.add("is-active");
  clickedTab.setAttribute("aria-selected", "true");
  targetPanel.classList.add("is-active");
  targetPanel.hidden = false;
}

function handleTabClick(event) {
  resetTabsAndPanels();
  activateTab(event.currentTarget);
}

tabs.forEach(function (tab) {
  tab.addEventListener("click", handleTabClick);
});

// ==========================================
// 7주차 및 9주차: 사용자 흐름과 폼 UI & 입력 경험 설계
// ==========================================

const plantFlow = document.querySelector("#plantFlow");
const plantForm = document.querySelector("#plantForm");
const plantSteps = document.querySelectorAll(".plant-step");
const plantProgress = document.querySelector("#plantProgress");

const plantNameField = document.querySelector("#plant-name-field");
const plantName = document.querySelector("#plantName");
const plantNameHelp = document.querySelector("#plant-name-help");
const plantNameCount = document.querySelector("#plant-name-count");
const plantNameError = document.querySelector("#plant-name-error");

const plantDateField = document.querySelector("#plant-date-field");
const plantDate = document.querySelector("#plantDate");
const plantDateError = document.querySelector("#plant-date-error");

const plantType = document.querySelector("#plantType");
const plantHelp = document.querySelector("#plantHelp");
const plantSummary = document.querySelector("#plantSummary");

// 9주차 조건부 입력 요소
const nutritionOption = document.querySelector("#nutrition-option");
const nutritionOptions = document.querySelector("#nutrition-options");
const nutritionCycleInputs = [...document.querySelectorAll('input[name="nutrition-cycle"]')];

// 9주차 제출 상태 및 실패 테스트 요소
const submitStatus = document.querySelector("#submit-status");
const forceSaveFailure = new URLSearchParams(location.search).has("save-error");

const plantNext1 = document.querySelector("#plantNext1");
const plantBack2 = document.querySelector("#plantBack2");
const plantNext2 = document.querySelector("#plantNext2");
const plantBack3 = document.querySelector("#plantBack3");
const plantComplete = document.querySelector("#plantComplete");
const plantRestart = document.querySelector("#plantRestart");

const stepNames = ["식물 정보 입력", "식물 종류 선택", "신청 내용 확인"];
let currentPlantStep = 1;
let isSubmitting = false;

// 13주차: 임시 보관 키 및 상태 안내 요소
const draftKey = "greenday-plant-draft-v1";
const draftNotice = document.querySelector("#draftNotice");
const draftStatus = document.querySelector("#draft-status");
const draftDiscard = document.querySelector("#draft-discard");

// 단계 표시 및 진행도 갱신 함수 (단계 제목에 초점 이동 및 13주차 임시 보관 연동)
function showPlantStep(step) {
  currentPlantStep = step;
  plantSteps.forEach((item) => {
    item.hidden = Number(item.dataset.step) !== step;
  });
  plantProgress.textContent =
    step <= 3 ? `${step} / 3 · ${stepNames[step - 1]}` : "신청 완료";

  if (step >= 1 && step <= 4) {
    const heading = plantSteps[step - 1].querySelector("h3");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  const plantFlowEl = document.querySelector("#plantFlow");
  if (plantFlowEl) {
    plantFlowEl.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  // 13주차: 1~3단계 위치 변경 시 임시 보관
  if (step <= 3 && typeof saveDraft === "function") {
    saveDraft();
  }
}

// 9주차 유닛 01: 조건부 입력 상태 갱신 함수
function syncNutritionFields() {
  if (!nutritionOption || !nutritionOptions) return;
  const open = nutritionOption.checked;
  nutritionOption.setAttribute("aria-expanded", String(open));
  nutritionOptions.hidden = !open;
  nutritionCycleInputs.forEach((input) => {
    input.disabled = !open;
  });
}

if (nutritionOption) {
  nutritionOption.addEventListener("change", syncNutritionFields);
  syncNutritionFields();
}

// 9주차 유닛 02: 실시간 글자 수 및 조건 충족 상태 갱신
function updatePlantNameExperience() {
  if (!plantName || !plantNameCount || !plantNameField || !plantNameHelp) return;
  const length = plantName.value.length;
  const enough = plantName.value.trim().length >= 2;
  const invalid = plantName.getAttribute("aria-invalid") === "true";

  plantNameCount.textContent = `${length} / 20자`;
  plantNameField.classList.toggle("is-valid", enough && !invalid);

  if (!invalid) {
    plantNameHelp.textContent = enough
      ? "입력 조건을 충족했습니다."
      : "식물을 구분할 수 있도록 2자 이상 입력해 주세요.";
  }
}

// 9주차 유닛 03: 오류 표시 및 해제 함수
function showPlantNameError(message) {
  if (!plantName || !plantNameError || !plantNameField) return false;
  plantName.setAttribute("aria-invalid", "true");
  plantNameError.textContent = message;
  plantNameField.classList.remove("is-valid");
  plantNameField.classList.add("has-error");
  return false;
}

function clearPlantNameError() {
  if (!plantName || !plantNameError || !plantNameField) return;
  plantName.removeAttribute("aria-invalid");
  plantNameError.textContent = "";
  plantNameField.classList.remove("has-error");
  updatePlantNameExperience();
}

function validatePlantName() {
  const name = plantName ? plantName.value.trim() : "";
  if (!name) {
    return showPlantNameError("식물 이름(애칭)을 입력해 주세요.");
  }
  if (name.length < 2) {
    return showPlantNameError("식물 이름을 2자 이상 입력해 주세요.");
  }
  clearPlantNameError();
  return true;
}

function showPlantDateError(message) {
  if (!plantDate || !plantDateError || !plantDateField) return false;
  plantDate.setAttribute("aria-invalid", "true");
  plantDateError.textContent = message;
  plantDateField.classList.add("has-error");
  return false;
}

function clearPlantDateError() {
  if (!plantDate || !plantDateError || !plantDateField) return;
  plantDate.removeAttribute("aria-invalid");
  plantDateError.textContent = "";
  plantDateField.classList.remove("has-error");
}

function validatePlantDate() {
  if (!plantDate || !plantDate.value) {
    return showPlantDateError("마지막으로 물 준 날짜를 선택해 주세요.");
  }
  clearPlantDateError();
  return true;
}

// 입력 중 실시간 검증 이벤트
if (plantName) {
  plantName.addEventListener("input", () => {
    updatePlantNameExperience();
    if (plantName.getAttribute("aria-invalid") === "true") {
      validatePlantName();
    }
  });
}

if (plantDate) {
  plantDate.addEventListener("change", () => {
    if (plantDate.getAttribute("aria-invalid") === "true") {
      validatePlantDate();
    }
  });
}

// 1단계 -> 2단계: 필수값 검증 및 첫 오류 필드로 초점 이동
if (plantNext1) {
  plantNext1.addEventListener("click", () => {
    const isNameValid = validatePlantName();
    const isDateValid = validatePlantDate();

    if (!isNameValid || !isDateValid) {
      if (!isNameValid) {
        plantName.focus();
      } else {
        plantDate.focus();
      }
      return;
    }

    showPlantStep(2);
  });
}

// 2단계: 식물 종류 선택에 따른 동적 도움말 표시
if (plantType) {
  plantType.addEventListener("change", () => {
    plantHelp.hidden = plantType.value !== "succulent";
  });
}

// 2단계 -> 1단계: 이전으로 이동 (입력값 유지)
if (plantBack2) {
  plantBack2.addEventListener("click", () => {
    showPlantStep(1);
    plantName.focus();
  });
}

// 13주차: 3단계 요약 문구 업데이트 함수 (복구 시에도 재사용)
function updatePlantSummary() {
  if (!plantSummary || !plantType) return;
  const selectedTypeName = plantType.options[plantType.selectedIndex]?.text || "";
  const nutritionChecked = nutritionOption && nutritionOption.checked;
  const selectedRadio = nutritionCycleInputs.find((r) => r.checked);
  const nutritionCycleText = nutritionChecked && selectedRadio ? selectedRadio.value : "미설정";
  const nutritionLabel = nutritionChecked ? ` · 영양제 알림: ${nutritionCycleText}` : "";

  plantSummary.textContent = `${plantName ? plantName.value.trim() : ""} · 마지막 물 준 날: ${plantDate ? plantDate.value : ""} · ${selectedTypeName}${nutritionLabel}`;
}

// 2단계 -> 3단계: 내용 확인으로 이동 (입력값 및 선택값 요약 반영)
if (plantNext2) {
  plantNext2.addEventListener("click", () => {
    updatePlantSummary();
    showPlantStep(3);
  });
}

// 3단계 -> 2단계: 이전으로 이동 (선택값 유지)
if (plantBack3) {
  plantBack3.addEventListener("click", () => {
    showPlantStep(2);
  });
}

// 9주차 유닛 03 & 13주차: 폼 submit 이벤트와 저장/로딩 상태 처리 (저장 중 잠금 포함)
function setSubmitState(loading, message) {
  isSubmitting = loading;
  if (plantForm) {
    plantForm.setAttribute("aria-busy", String(loading));
  }
  if (plantComplete) {
    plantComplete.disabled = loading;
    plantComplete.textContent = loading ? "저장하는 중..." : "알림 신청 완료하기 →";
  }
  // 13주차: 저장 중 '처음부터 입력하기' 버튼 비활성화 잠금
  if (draftDiscard) {
    draftDiscard.disabled = loading;
  }
  if (submitStatus) {
    submitStatus.textContent = message;
  }
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

async function persistPlantPlan(newPlant) {
  await wait(600);

  if (forceSaveFailure) {
    throw new Error("수업용 저장 실패 시뮬레이션");
  }

  registeredPlants.push(newPlant);
  renderPlantList();
}

if (plantForm) {
  plantForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (currentPlantStep === 1) {
      if (plantNext1) plantNext1.click();
      return;
    }

    if (currentPlantStep !== 3) return;

    const isNameValid = validatePlantName();
    const isDateValid = validatePlantDate();

    if (!isNameValid || !isDateValid) {
      showPlantStep(1);
      window.requestAnimationFrame(() => {
        plantForm.querySelector('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    const plantTypeOption = plantType.options[plantType.selectedIndex].text;
    const cleanTypeName = plantTypeOption.split(" (")[0];
    const nutritionChecked = nutritionOption && nutritionOption.checked;
    const selectedRadio = nutritionCycleInputs.find((r) => r.checked);
    const nutritionCycleText = nutritionChecked && selectedRadio ? selectedRadio.value : null;

    const newPlant = {
      id: Date.now(),
      name: plantName.value.trim(),
      lastDate: plantDate.value,
      type: plantType.value,
      typeName: cleanTypeName,
      cycleDays: plantCycleDays[plantType.value] || 7,
      nutrition: nutritionCycleText,
      isWateredToday: false,
      cancelled: false
    };

    setSubmitState(true, "알림 신청을 저장하고 있습니다.");

    try {
      await persistPlantPlan(newPlant);
      // 13주차: 저장 성공 시 임시 보관 데이터 완전 삭제
      clearDraft();
      // 14주차: '알림 취소됨' 등 다른 필터 상태에서도 방금 저장한 식물이 바로 보이도록 '관리 중' 목록으로 전환
      setActiveFilter("active");
      renderPlantList();
      setSubmitState(false, "알림 신청이 성공적으로 완료되었습니다.");
      showPlantStep(4);
    } catch {
      setSubmitState(
        false,
        "저장하지 못했습니다. 입력한 내용은 그대로 두었습니다. 다시 시도해 주세요."
      );
    }
  });
}

// 4단계 -> 다시 시작: 모든 입력값과 화면 상태 완전 초기화
if (plantRestart) {
  plantRestart.addEventListener("click", () => {
    // 13주차: 새 식물 등록 시 이전 임시값 완전 삭제
    clearDraft();
    if (plantForm) plantForm.reset();
    syncNutritionFields();

    if (plantNameCount) plantNameCount.textContent = "0 / 20자";
    if (plantNameHelp) plantNameHelp.textContent = "식물을 구분할 수 있도록 2자 이상 입력해 주세요.";
    if (plantNameError) plantNameError.textContent = "";
    if (plantDateError) plantDateError.textContent = "";

    if (plantName) plantName.removeAttribute("aria-invalid");
    if (plantDate) plantDate.removeAttribute("aria-invalid");
    if (plantNameField) plantNameField.classList.remove("is-valid", "has-error");
    if (plantDateField) plantDateField.classList.remove("has-error");
    setSubmitState(false, "");

    showPlantStep(1);
    if (plantName) plantName.focus();
  });
}
// ==========================================
// 13주차: 입력 상태의 임시 보관(sessionStorage) · 복구 · 초기화 구현
// ==========================================

// 1. 현재 폼 입력값과 진행 단계 추출
function getDraftValues() {
  const selectedRadio = nutritionCycleInputs.find((r) => r.checked);
  return {
    title: plantName ? plantName.value : "",
    date: plantDate ? plantDate.value : "",
    type: plantType ? plantType.value : "monstera",
    nutrition: nutritionOption ? nutritionOption.checked : false,
    nutritionCycle: selectedRadio ? selectedRadio.value : "월 1회",
    step: currentPlantStep
  };
}

// 2. 실제 의미 있는 입력/선택 변경 여부 판별 (빈 기본 양식은 보관 제외)
function hasDraftInput(draft) {
  return Boolean(
    (draft.title && draft.title.trim() !== "") ||
    (draft.date && draft.date.trim() !== "") ||
    (draft.type && draft.type !== "monstera") ||
    draft.nutrition ||
    (draft.step && draft.step > 1)
  );
}

// 3. 입력값 임시 보관 (sessionStorage)
function saveDraft() {
  const draft = getDraftValues();
  if (!hasDraftInput(draft)) {
    clearDraft();
    return;
  }
  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
    const savedMessage = "작성 내용을 임시 보관했어요.";
    if (draftStatus && draftStatus.textContent !== savedMessage && !draftStatus.textContent.includes("불러왔어요")) {
      draftStatus.textContent = savedMessage;
    }
    if (draftDiscard) {
      draftDiscard.hidden = false;
    }
  } catch {
    if (draftStatus) {
      draftStatus.textContent =
        "작성 내용을 임시 보관하지 못했어요. 새로고침하면 작성 내용이 사라질 수 있어요.";
    }
  }
}

// 4. 입력창 및 선택 변경 시 실시간 보관 이벤트 연결
if (plantForm) {
  plantForm.addEventListener("input", saveDraft);
  plantForm.addEventListener("change", saveDraft);
}

// 5. 보관값 파싱 및 무결성 검사
function readDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));
    if (!draft || typeof draft.title !== "string") {
      return null;
    }
    return draft;
  } catch {
    return null;
  }
}

// 6. 초안 복구 실행 함수
function restoreDraft() {
  const draft = readDraft();
  if (!draft) return;

  // 알림 신청 섹션이 숨겨져 있다면 노출
  if (plantFlow) {
    plantFlow.hidden = false;
  }

  // 1단계 입력값 복구 및 글자 수 경험 갱신
  if (plantName) {
    plantName.value = draft.title.slice(0, 20);
  }
  if (plantDate) {
    plantDate.value = draft.date || "";
  }
  updatePlantNameExperience();

  // 2단계 식물 종류 및 영양제 옵션 복구
  if (plantType && draft.type) {
    plantType.value = draft.type;
    plantType.dispatchEvent(new Event("change"));
  }

  if (nutritionOption) {
    nutritionOption.checked = draft.nutrition === true;
  }
  if (draft.nutritionCycle) {
    const targetRadio = nutritionCycleInputs.find((r) => r.value === draft.nutritionCycle);
    if (targetRadio) {
      targetRadio.checked = true;
    }
  }
  syncNutritionFields();

  // 단계 검사: 제목이 2자 이상이고 날짜가 있어야 2·3단계 복구 허용
  const validStep = Number.isInteger(draft.step) && draft.step >= 1 && draft.step <= 3;
  const hasValidInputs = plantName && plantName.value.trim().length >= 2 && plantDate && plantDate.value;
  const step = validStep && hasValidInputs ? draft.step : 1;

  if (step === 3) {
    updatePlantSummary();
  }
  showPlantStep(step);

  if (draftStatus) {
    draftStatus.textContent = `작성 내용을 불러왔어요. ${step}단계부터 이어서 작성하세요.`;
  }
  if (draftDiscard) {
    draftDiscard.hidden = false;
  }
}

// 7. 초안 삭제 함수
function clearDraft() {
  try {
    sessionStorage.removeItem(draftKey);
  } catch {}
  if (draftDiscard) {
    draftDiscard.hidden = true;
  }
  if (draftStatus) {
    draftStatus.textContent = "";
  }
}

// 8. 처음부터 입력하기 버튼 클릭 이벤트
if (draftDiscard) {
  draftDiscard.addEventListener("click", () => {
    if (isSubmitting) return;
    clearDraft();
    if (plantForm) plantForm.reset();
    syncNutritionFields();

    if (plantNameCount) plantNameCount.textContent = "0 / 20자";
    if (plantNameHelp) plantNameHelp.textContent = "식물을 구분할 수 있도록 2자 이상 입력해 주세요.";
    if (plantNameError) plantNameError.textContent = "";
    if (plantDateError) plantDateError.textContent = "";

    if (plantName) plantName.removeAttribute("aria-invalid");
    if (plantDate) plantDate.removeAttribute("aria-invalid");
    if (plantNameField) plantNameField.classList.remove("is-valid", "has-error");
    if (plantDateField) plantDateField.classList.remove("has-error");
    updatePlantNameExperience();

    showPlantStep(1);
    if (draftStatus) {
      draftStatus.textContent = "처음부터 입력할 수 있어요.";
    }
    if (plantName) {
      plantName.focus();
    }
  });
}

// 새로고침 직후 초안 복구 실행
restoreDraft();


// ==========================================
// 10~12주차: 내비게이션 UI, 재사용 가능한 UI 컴포넌트 (식물 카드 & 상세 모달), 상태 관리
// ==========================================

// 내비게이션 및 모바일 메뉴 요소
const navLinks = document.querySelectorAll(".main-nav a");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

// 필터 버튼 및 상태
const filterButtons = document.querySelectorAll(".filter-button");
let currentFilter = "all";

const plantListSection = document.querySelector("#plantListSection");
const plantCountBadge = document.querySelector("#plantCountBadge");
const plantEmptyState = document.querySelector("#plantEmptyState");
const plantCardsContainer = document.querySelector("#plantCardsContainer");
const emptyAddButton = document.querySelector("#emptyAddButton");
const viewListButton = document.querySelector("#viewListButton");

// 12주차: 상세 모달 대화상자(dialog) 요소
const plantDialog = document.querySelector("#plant-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const dialogCloseBtn = plantDialog ? plantDialog.querySelector(".dialog-close") : null;
const dialogConfirmBtn = document.querySelector("#dialog-confirm");
const sidebarCta = document.querySelector(".sidebar-cta");
let lastFocusedElement = null;

// 식물 종류별 권장 주기 (일수)
const plantCycleDays = {
  monstera: 7,
  succulent: 30,
  pothos: 6,
  tablepalm: 4
};

// 등록된 식물 목록 상태 배열 (12주차: 접속 시 컴포넌트를 즉시 체험할 수 있도록 샘플 데이터 1건 포함)
let registeredPlants = [
  {
    id: 1,
    name: "초록 몬스테라",
    type: "monstera",
    typeName: "몬스테라",
    cycleDays: 7,
    lastDate: "2026-11-12",
    isWateredToday: false,
    nutrition: "월 1회 액체 비료",
    cancelled: false
  }
];

// 1. 현재 메뉴 위치 표시 함수 (12주차: 접근성 표준 aria-current="location" 적용)
function updateCurrentNav() {
  const currentHash = window.location.hash;

  navLinks.forEach((link) => {
    const current = currentHash
      ? link.getAttribute("href") === currentHash
      : link === navLinks[0];

    link.classList.toggle("is-current", current);

    if (current) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // 현재 메뉴 위치를 브라우저 탭 제목(document.title)에 실시간 반영
  const currentLink = document.querySelector('.main-nav a[aria-current="location"]');
  const pageName = currentLink ? currentLink.textContent.trim() : "홈";
  document.title = `${pageName} | ${serviceName}`;

  if (currentHash === "#plantFlow" && plantFlow && plantFlow.hidden) {
    plantFlow.hidden = false;
  }
}

window.addEventListener("hashchange", updateCurrentNav);
updateCurrentNav();

// 2. 모바일 메뉴 열기/닫기 토글
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.textContent = isOpen ? "메뉴 닫기" : "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Esc 키로 열린 모바일 메뉴 닫기 및 초점 복귀
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !mainNav || !mainNav.classList.contains("is-open")) return;
  mainNav.classList.remove("is-open");
  if (menuToggle) {
    menuToggle.textContent = "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});

// 14주차: 알림 신청 섹션 열기 헬퍼 (작성 중이던 1~3단계 유지)
function openPlantFlow() {
  if (!plantFlow) return;
  plantFlow.hidden = false;
  const stepToShow = currentPlantStep >= 1 && currentPlantStep <= 3 ? currentPlantStep : 1;
  showPlantStep(stepToShow);
  if (stepToShow === 1 && plantName) {
    plantName.focus();
  }
}

if (sidebarCta) {
  sidebarCta.addEventListener("click", () => {
    openPlantFlow();
  });
}

// 목적지 선택 시 모바일 메뉴 자동 닫기 및 알림 신청 섹션 열기
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mainNav && menuToggle) {
      mainNav.classList.remove("is-open");
      menuToggle.textContent = "메뉴 열기";
      menuToggle.setAttribute("aria-expanded", "false");
    }

    const targetHash = link.getAttribute("href");
    if (targetHash === "#plantFlow") {
      openPlantFlow();
    }
  });
});

// HTML 특수문자 이스케이프 함수
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text || "";
  return div.innerHTML;
}

// 날짜 객체를 YYYY-MM-DD 문자열로 변환하는 함수
function formatDateToString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// 다음 물주기 날짜 및 D-Day 계산 함수
function calculateNextWatering(lastDateStr, cycleDays, isWateredToday) {
  const [year, month, day] = lastDateStr.split("-").map(Number);
  const nextDate = new Date(year, month - 1, day + cycleDays);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffTime = nextDate.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  const nextDateStr = formatDateToString(nextDate);

  if (isWateredToday) {
    return {
      ddayText: "오늘 완료 🌱",
      badgeClass: "is-done",
      nextDateStr: nextDateStr
    };
  }

  if (diffDays === 0) {
    return {
      ddayText: "오늘 물주기! (D-Day)",
      badgeClass: "is-urgent",
      nextDateStr: nextDateStr
    };
  } else if (diffDays < 0) {
    return {
      ddayText: `물주기 ${Math.abs(diffDays)}일 지남!`,
      badgeClass: "is-urgent",
      nextDateStr: nextDateStr
    };
  } else if (diffDays <= 2) {
    return {
      ddayText: `D-${diffDays} (임박)`,
      badgeClass: "is-urgent",
      nextDateStr: nextDateStr
    };
  } else {
    return {
      ddayText: `D-${diffDays}`,
      badgeClass: "is-normal",
      nextDateStr: nextDateStr
    };
  }
}

// 조건에 맞는 식물 목록 필터링 함수
function getVisiblePlants() {
  return registeredPlants.filter((plant) => {
    if (currentFilter === "all") return true;
    if (currentFilter === "cancelled") return Boolean(plant.cancelled);
    return !plant.cancelled; // "active" (관리 중)
  });
}

// ==========================================
// [12주차 UI 컴포넌트 1] 반려식물 카드 컴포넌트 (재사용 가능한 순수 생성 함수)
// ==========================================
function createPlantCard(plant) {
  const info = calculateNextWatering(
    plant.lastDate,
    plant.cycleDays,
    plant.isWateredToday
  );
  const isCancelled = Boolean(plant.cancelled);

  const card = document.createElement("article");
  card.className = `plant-card ${isCancelled ? "is-cancelled" : ""}`;
  card.dataset.id = String(plant.id);

  card.innerHTML = `
    <div class="plant-card-top card-top">
      <div>
        <h3 class="plant-title">${escapeHtml(plant.name)}</h3>
        <span class="plant-type-tag">${escapeHtml(plant.typeName)} · 권장 ${plant.cycleDays}일마다</span>
      </div>
      <span class="plant-state dday-badge ${isCancelled ? "is-cancelled" : info.badgeClass}">
        ${isCancelled ? "알림 중단" : info.ddayText}
      </span>
    </div>

    <div class="plant-meta">
      <p>
        <strong>마지막 물 준 날:</strong>
        <time datetime="${plant.lastDate}">${plant.lastDate}</time>
      </p>
      <p>
        <strong>다음 물주기 예정:</strong>
        <time datetime="${info.nextDateStr}">${isCancelled ? "알림 중단됨" : info.nextDateStr}</time>
      </p>
      ${plant.nutrition ? `<p><strong>영양제 알림:</strong> ${escapeHtml(plant.nutrition)}</p>` : ""}
    </div>

    <div class="plant-actions card-actions">
      <button type="button" class="button button--ghost" data-action="open" data-id="${plant.id}" aria-label="${escapeHtml(plant.name)} 상세 정보 보기">
        상세 보기
      </button>
      ${
        !isCancelled
          ? `<button type="button" class="button button--primary btn-water" data-action="water" data-id="${plant.id}">
              🌱 오늘 물주기
            </button>`
          : ""
      }
      <button type="button" class="button ${isCancelled ? "button--primary btn-restore" : "button--danger btn-delete"}" data-action="toggle" data-id="${plant.id}">
        ${isCancelled ? "↺ 알림 다시 시작" : "알림 취소"}
      </button>
    </div>
  `;

  return card;
}

// ==========================================
// [12주차 UI 컴포넌트 2] 상세 정보 모달 대화상자(dialog) 컴포넌트 제어
// ==========================================
function openPlantModal(plantId) {
  if (!plantDialog) return;

  const plant = registeredPlants.find((item) => item.id === plantId);
  if (!plant) return;

  const info = calculateNextWatering(
    plant.lastDate,
    plant.cycleDays,
    plant.isWateredToday
  );
  const isCancelled = Boolean(plant.cancelled);

  // 모달 내용 바인딩
  if (dialogTitle) {
    dialogTitle.textContent = `${plant.name} 상세 정보`;
  }

  if (dialogContent) {
    dialogContent.innerHTML = `
      <dl>
        <dt>식물 애칭</dt>
        <dd><strong>${escapeHtml(plant.name)}</strong></dd>

        <dt>식물 품종</dt>
        <dd>${escapeHtml(plant.typeName)} (권장 주기: ${plant.cycleDays}일마다)</dd>

        <dt>알림 상태</dt>
        <dd>${isCancelled ? '<span class="status-badge is-cancelled">알림 취소됨</span>' : '<span class="status-badge is-active">정상 관리 중</span>'}</dd>

        <dt>마지막 물 준 날</dt>
        <dd><time datetime="${plant.lastDate}">${plant.lastDate}</time></dd>

        <dt>다음 물주기 예정일</dt>
        <dd><time datetime="${info.nextDateStr}">${isCancelled ? "알림이 중단되었습니다" : `${info.nextDateStr} (${info.ddayText})`}</time></dd>

        <dt>영양제 공급 주기</dt>
        <dd>${escapeHtml(plant.nutrition || "설정된 영양제 알림 없음")}</dd>
      </dl>
    `;
  }

  // 이전 초점 저장 및 모달 열기
  lastFocusedElement = document.activeElement;
  plantDialog.showModal();

  // 접근성: 모달 내부 닫기 버튼으로 초점 이동
  if (dialogCloseBtn) {
    dialogCloseBtn.focus();
  }
}

function closePlantModal() {
  if (!plantDialog || !plantDialog.open) return;
  plantDialog.close();

  // 접근성: 모달이 닫히면 직전에 클릭했던 원래 요소로 초점 복귀
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

// 모달 닫기 및 확인 완료 버튼 이벤트
if (dialogCloseBtn) {
  dialogCloseBtn.addEventListener("click", closePlantModal);
}
if (dialogConfirmBtn) {
  dialogConfirmBtn.addEventListener("click", closePlantModal);
}

// 모달 외부(백드롭) 클릭 시 닫기
if (plantDialog) {
  plantDialog.addEventListener("click", (event) => {
    const rect = plantDialog.getBoundingClientRect();
    const isClickedInDialog =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!isClickedInDialog) {
      closePlantModal();
    }
  });

  // 네이티브 Esc 닫기 이벤트(cancel) 발생 시 원래 요소로 초점 복귀
  plantDialog.addEventListener("cancel", () => {
    setTimeout(() => {
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }, 0);
  });
}

// 5. 식물 목록 화면 렌더링 함수
function renderPlantList() {
  if (!plantCountBadge || !plantEmptyState || !plantCardsContainer) return;

  const visiblePlants = getVisiblePlants();
  const count = visiblePlants.length;
  const isFiltered = currentFilter !== "all";

  // 상태 뱃지 및 접근성 안내 갱신
  const statusLabel =
    currentFilter === "cancelled"
      ? "알림 취소됨"
      : currentFilter === "active"
        ? "관리 중"
        : "전체 등록";
  plantCountBadge.textContent = `${count}개 ${statusLabel}`;
  plantCountBadge.setAttribute("aria-label", `현재 표시 중인 식물 ${count}개`);

  const emptyTitle = plantEmptyState.querySelector(".empty-title");
  const emptyDesc = plantEmptyState.querySelector(".empty-desc");

  // 분기 1: 표시할 식물이 없는 경우
  if (count === 0) {
    plantEmptyState.hidden = false;
    plantCardsContainer.hidden = true;
    plantCardsContainer.innerHTML = "";

    if (isFiltered) {
      if (emptyTitle) emptyTitle.textContent = "선택한 상태의 반려식물이 없어요.";
      if (emptyDesc) emptyDesc.textContent = "다른 상태 필터를 선택하여 등록된 식물을 확인해 보세요.";
      if (emptyAddButton) {
        emptyAddButton.hidden = false;
        emptyAddButton.textContent = "전체 식물 보기";
      }
    } else {
      if (emptyTitle) emptyTitle.textContent = "등록된 반려식물 알림이 없습니다";
      if (emptyDesc) emptyDesc.textContent = "위의 물주기 알림 신청을 통해 키우시는 식물을 등록해 보세요.";
      if (emptyAddButton) {
        emptyAddButton.hidden = false;
        emptyAddButton.textContent = "식물 등록하러 가기";
      }
    }
    return;
  }

  // 분기 2: 표시할 식물이 있는 경우 (재사용 컴포넌트 createPlantCard 호출)
  plantEmptyState.hidden = true;
  plantCardsContainer.hidden = false;
  plantCardsContainer.innerHTML = "";

  visiblePlants.forEach((plant) => {
    const cardEl = createPlantCard(plant);
    plantCardsContainer.appendChild(cardEl);
  });
}

// 14주차: 목록 필터 상태 동기화 헬퍼
function setActiveFilter(filterValue) {
  currentFilter = filterValue;
  filterButtons.forEach((item) => {
    const selected = item.dataset.filter === filterValue;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
}

// 6. 필터 버튼 클릭 이벤트 연결
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveFilter(button.dataset.filter);
    renderPlantList();

    // 필터 조작 시 음성 안내
    const count = getVisiblePlants().length;
    const filterName = button.textContent.trim();
    if (plantCountBadge) {
      plantCountBadge.textContent = count > 0
        ? `${filterName} 식물 ${count}개가 표시됩니다.`
        : `${filterName} 식물이 없습니다. 다른 상태를 선택해 보세요.`;
    }
  });
});

// 4단계 완료 화면에서 '내 알림 목록 보기' 클릭 시 스크롤 이동 및 목록 제목 초점
if (viewListButton && plantListSection) {
  viewListButton.addEventListener("click", () => {
    plantListSection.scrollIntoView({ behavior: "smooth" });
    const listHeading = plantListSection.querySelector("h2");
    if (listHeading) {
      listHeading.tabIndex = -1;
      listHeading.focus({ preventScroll: true });
    }
  });
}

// 빈 상태 버튼 클릭 시 전체 보기 복귀 또는 1단계 등록 이동
if (emptyAddButton) {
  emptyAddButton.addEventListener("click", () => {
    if (currentFilter !== "all") {
      const allButton = document.querySelector('.filter-button[data-filter="all"]');
      if (allButton) {
        allButton.click();
        allButton.focus();
      }
    } else if (plantFlow) {
      plantFlow.hidden = false;
      showPlantStep(1);
      plantFlow.scrollIntoView({ behavior: "smooth" });
      plantName?.focus();
    }
  });
}

// 카드 내 이벤트 위임: '상세 보기', '오늘 물주기 완료', '알림 상태 토글(취소/다시시작)'
if (plantCardsContainer) {
  plantCardsContainer.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;

    const action = target.dataset.action;
    const id = Number(target.dataset.id);
    const plant = registeredPlants.find((item) => item.id === id);
    if (!plant) return;

    if (action === "open") {
      openPlantModal(id);
    } else if (action === "water") {
      const todayStr = formatDateToString(new Date());
      plant.lastDate = todayStr;
      plant.isWateredToday = true;
      renderPlantList();
    } else if (action === "toggle") {
      plant.cancelled = !plant.cancelled;
      renderPlantList();

      // 카드가 사라지거나 변경된 경우 초점 관리
      const currentSelectedFilter = document.querySelector('.filter-button[aria-pressed="true"]');
      currentSelectedFilter?.focus();
    }
  });
}

// 초기 화면 로드 시 목록 상태 초기화
renderPlantList();
