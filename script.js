const projects = {
  race: {
    title: "시티 페이스 5K",
    copy: "입문자도 출발이 부담스럽지 않도록 예상 페이스별로 출발 그룹을 나눴습니다. 한서윤은 접수 방식, 출발 동선, 자원봉사자 안내 자료를 맡았습니다. 가상 운영 결과 참가자 240명 중 96%가 완주했습니다."
  },
  club: {
    title: "퍼스트 마일",
    copy: "처음 달리는 사람을 위한 4주 프로그램입니다. 걷기와 달리기를 번갈아 진행하고 마지막 주에는 각자 선택한 페이스로 함께 달렸습니다. 한서윤은 커리큘럼과 출석 기록을 관리했고, 가상 참가자 60명 중 48명이 수료했습니다."
  },
  voices: {
    title: "러너의 첫 문장",
    copy: "러너 8명에게 다시 달리고 싶어진 순간을 물었습니다. 한서윤은 인터뷰와 편집을 맡고, 각 영상에 입문 모임 안내를 연결했습니다. 가상 캠페인 집계에서 신청 페이지로 연결된 방문은 320회였습니다."
  }
};

const dialog = document.querySelector("#project-dialog");
const title = document.querySelector("#project-title");
const copy = document.querySelector("#project-copy");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    title.textContent = project.title;
    copy.textContent = project.copy;
    dialog.showModal();
  });
});
