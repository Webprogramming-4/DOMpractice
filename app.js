// 1. 필요한 HTML 요소들 선택하기
const todoInput = document.querySelector('#todo-input'); 
const addButton = document.querySelector('#add-button');
const todoList = document.querySelector('#todo-list');

// 2. '추가' 버튼에 클릭 이벤트 리스너 달기
addButton.addEventListener('click', function() {
    // 3. 인풋에 입력된 값 가져오기
    const newTodoText = todoInput.value;

    // (예외 처리) 인풋이 비어있으면 함수 종료
    if (newTodoText === "") {
        alert("할 일을 입력하세요!");
        return;
    }

    // 4. 새로운 <li> 요소 생성하기
    const newLi = document.createElement('li');

    // 5. <li> 요소에 인풋 값(텍스트) 넣기
    newLi.textContent = newTodoText;

    // 6. (가장 중요!) <ul> 목록의 자식으로 <li> 추가하기 (DOM 트리 조작)
    todoList.appendChild(newLi);

    // 7. 인풋 박스 비우기
    todoInput.value = "";
});


// 핵심 DOM 조작
// 1. 요소 선택 : document.querySelector() : 인풋,버튼,목록 태그 선택
// 2. 이벤트 리스닝 : addButton.addEventListener('click',...) : 버튼 클릭 감지
// 3. 요소 생성 : document.createElement('li') : 새로운 <li> 태그 생성  
// 4. 콘텐츠 변경: li.textContent = ... : <li>에 인풋값 넣기
// 5. DOM 트리 조작 : ul.appendChild(li) : <ul>의 자식으로 자식으로 <li> 추가