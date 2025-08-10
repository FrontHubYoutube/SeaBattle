let targetCell = null; 
let dragEnter = null;

function createModal() {
  const modal = document.createElement("div");
  modal.classList.add("modal");
  document.body.append(modal);
}

function createShadow() {
  const shadow = document.createElement("div");
  shadow.classList.add("shadow");
  document.body.append(shadow);
}

function createModalTitle(title) {
  const modal = document.querySelector(".modal");
  const modalTitle = document.createElement("div");
  modalTitle.classList.add("modalTitle");
  modalTitle.innerHTML = title;
  modal.append(modalTitle);
}

function createModalButton(text, clickFunction) {
  const modal = document.querySelector(".modal");
  const modalButton = document.createElement("div");
  modalButton.classList.add("modalButton");
  modalButton.innerHTML = text;
  modalButton.onclick = clickFunction
  modal.append(modalButton);
}

function start() {
  createModal();
  createShadow();
  setTimeout(() => {
    createModalTitle("Готов сыграть?");
    createModalButton("Начать игру", () => {
      const modal = document.querySelector(".modal");
  const modalTitle = document.querySelector(".modalTitle");
  const modalButton = document.querySelector(".modalButton");
  const shadow = document.querySelector(".shadow");
    modal.removeChild(modalTitle);
    modal.removeChild(modalButton);
    modal.classList.add("reverse");
    setTimeout(() => {
      document.body.removeChild(shadow);
      document.body.removeChild(modal);
      createAlignmentOfForces();
    }, 800);
  });
  }, 1000);
}
start();

function createAlignmentOfForces() {
  const battleBtn = document.createElement("div");
  battleBtn.classList.add("battleBtn");
  battleBtn.innerHTML = "В БОЙ";
  battleBtn.style.pointerEvents = "none";
  battleBtn.onclick = () => {
    const shipContainer = document.querySelector('.shipContainer')
    shipContainer.classList.add('remove')
    setTimeout(()=>{
      document.querySelector('.mainContainer').removeChild(shipContainer)
      createComputerField();
    }, 1000)
  }
  document.body.append(battleBtn);
  const gameTitle = document.createElement("div");
  gameTitle.classList.add("gameTitle");
  gameTitle.innerHTML = "Размести свой флот на карте";
  document.body.append(gameTitle);
  const mainContainer = document.createElement("div");
  mainContainer.classList.add("mainContainer");
  document.body.append(mainContainer);
  createShipContainer();
  createFieldContainer();
}

function createShipContainer() {
  const mainContainer = document.querySelector(".mainContainer");
  const shipContainer = document.createElement("div");
  shipContainer.classList.add("shipContainer");
  mainContainer.append(shipContainer);
  createShipContainerRow();
}

function createShipContainerRow() {
  const shipContainer = document.querySelector(".shipContainer");
  for (let i = 0; i < 4; i++) {
    const shipContainerRow = document.createElement("div");
    shipContainerRow.classList.add("shipContainerRow");
    shipContainer.append(shipContainerRow);
    const shipContainerImage = document.createElement("div");
    shipContainerImage.classList.add("shipContainerImage");
    const shipImageTitle = document.createElement("div");
    const shipImage = document.createElement("img");
    switch (i) {
      case 0:
        shipImage.setAttribute("src", "/assets/battleship.png");
        shipImageTitle.innerHTML = "Линкор";
        break;
      case 1:
        shipImage.setAttribute("src", "/assets/destroyer.png");
        shipImageTitle.innerHTML = "Эсминец";
        break;
      case 2:
        shipImage.setAttribute("src", "/assets/cruiser.png");
        shipImageTitle.innerHTML = "Крейсер";
        break;
      case 3:
        shipImage.setAttribute("src", "/assets/boat.png");
        shipImageTitle.innerHTML = "Катер";
        break;
    }
    shipImageTitle.classList.add("shipImageTitle");
    shipImage.classList.add("shipImage");
    shipImage.setAttribute("draggable", "true");
    shipImage.onmousedown = (event) => {
      const copyShipImage = shipImage.cloneNode();
      targetCell = 4 - event.target.id;
      copyShipImage.classList.remove("shipImage");
      copyShipImage.classList.add("copyShipImage");
      copyShipImage.style.width =
        `${
          (4 - event.target.id) * document.querySelector(".cell").clientWidth
        }` + "px";
      document.body.append(copyShipImage);
      copyShipImage.style.position = 'absolute'
      copyShipImage.style.left =
        event.pageX - copyShipImage.offsetWidth / 2 + "px";
      copyShipImage.style.top =
        event.pageY + copyShipImage.offsetHeight / 2 + "px";
      copyShipImage.addEventListener("dragstart", (event) => {
        // в качестве перетаскиваемых данных устанавливаем html-код элемента
        event.dataTransfer.setData("text/html", event.target.outerHTML);
      });
      copyShipImage.addEventListener("drag", (event) => {
        event.target.style.opacity = "0";
      });
      copyShipImage.addEventListener("dragend", (event) => {
        document.body.onmouseup = null;
        document.body.removeChild(event.target);
        document.querySelectorAll(".cell").forEach((item) => {
          item.style.background = "none";
        });
      });
      document.body.onmouseup = () => {
        document.body.removeChild(copyShipImage);
        document.body.onmouseup = null;
      };
    };
    shipImage.id = i;
    shipContainerImage.append(shipImage);
    shipContainerImage.append(shipImageTitle);
    shipContainerRow.append(shipContainerImage);
    const multiplySymbol = document.createElement("div");
    multiplySymbol.classList.add("multiplySymbol");
    multiplySymbol.innerHTML = "x";
    shipContainerRow.append(multiplySymbol);
    const shipCount = document.createElement("div");
    shipCount.classList.add("shipCount");
    shipCount.innerHTML = i + 1;
    shipContainerRow.append(shipCount);
  }
}

function createFieldContainer() {
  const mainContainer = document.querySelector(".mainContainer");
  const fieldContainer = document.createElement("div");
  fieldContainer.classList.add("fieldContainer");
  mainContainer.append(fieldContainer);
  for (let i = 0; i < 100; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.id = `cell_${i}`;
    fieldContainer.append(cell);
    cell.addEventListener("dragenter", (event) => {
      document.querySelectorAll(".cell").forEach((item) => {
        item.style.background = "none";
        switch (targetCell) {
          case 4:
            item.classList.remove("battleship");
            break;
          case 3:
            item.classList.remove("destroyer");
            break;
          case 2:
            item.classList.remove("cruiser");
            break;
          case 1:
            item.classList.remove("boat");
            break;
        }
      });
      if (Number(event.target.id.slice(5, 7)) + targetCell > 99) {
        dragEnter = document.getElementById(event.target.id);
        for (let i = 0; i < targetCell; i++) {
          document.getElementById(`cell_${99 - i}`).style.background = "yellow";
          switch (targetCell) {
            case 4:
              document
                .getElementById(`cell_${99 - i}`)
                .classList.add("battleship");
              break;
            case 3:
              document
                .getElementById(`cell_${99 - i}`)
                .classList.add("destroyer");
              break;
            case 2:
              document
                .getElementById(`cell_${99 - i}`)
                .classList.add("cruiser");
              break;
            case 1:
              document.getElementById(`cell_${99 - i}`).classList.add("boat");
              break;
          }
        }
        return true;
      }
      for (let i = 0; i < targetCell; i++) {
        document.getElementById(
          `cell_${Number(event.target.id.slice(5, 7)) + i}`
        ).style.background = "yellow";
        switch (targetCell) {
          case 4:
            document
              .getElementById(`cell_${Number(event.target.id.slice(5, 7)) + i}`)
              .classList.add("battleship");
            break;
          case 3:
            document
              .getElementById(`cell_${Number(event.target.id.slice(5, 7)) + i}`)
              .classList.add("destroyer");
            break;
          case 2:
            document
              .getElementById(`cell_${Number(event.target.id.slice(5, 7)) + i}`)
              .classList.add("cruiser");
            break;
          case 1:
            document
              .getElementById(`cell_${Number(event.target.id.slice(5, 7)) + i}`)
              .classList.add("boat");
            break;
        }
      }
      dragEnter = document.getElementById(event.target.id);
      if (Number(event.target.id.slice(6, 8)) + targetCell > 10) {
        for (let i = 0; i < targetCell; i++) {
          document.getElementById(
            `cell_${Number(event.target.id.slice(5, 6)) * 10 + 9 - i}`
          ).style.background = "yellow";
          switch (targetCell) {
            case 4:
              document
                .getElementById(
                  `cell_${Number(event.target.id.slice(5, 6)) * 10 + 9 - i}`
                )
                .classList.add("battleship");
              break;
            case 3:
              document
                .getElementById(
                  `cell_${Number(event.target.id.slice(5, 6)) * 10 + 9 - i}`
                )
                .classList.add("destroyer");
              break;
            case 2:
              document
                .getElementById(
                  `cell_${Number(event.target.id.slice(5, 6)) * 10 + 9 - i}`
                )
                .classList.add("cruiser");
              break;
            case 1:
              document
                .getElementById(
                  `cell_${Number(event.target.id.slice(5, 6)) * 10 + 9 - i}`
                )
                .classList.add("boat");
              break;
          }
          document.getElementById(
            `cell_${
              Number(event.target.id.slice(5, 6)) * 10 + 9 + targetCell - i
            }`
          ).style.background = "none";
          switch (targetCell) {
            case 4:
              document
                .getElementById(
                  `cell_${
                    Number(event.target.id.slice(5, 6)) * 10 +
                    9 +
                    targetCell -
                    i
                  }`
                )
                .classList.remove("battleship");
              break;
            case 3:
              document
                .getElementById(
                  `cell_${
                    Number(event.target.id.slice(5, 6)) * 10 +
                    9 +
                    targetCell -
                    i
                  }`
                )
                .classList.remove("destroyer");
              break;
            case 2:
              document
                .getElementById(
                  `cell_${
                    Number(event.target.id.slice(5, 6)) * 10 +
                    9 +
                    targetCell -
                    i
                  }`
                )
                .classList.remove("cruiser");
              break;
            case 1:
              document
                .getElementById(
                  `cell_${
                    Number(event.target.id.slice(5, 6)) * 10 +
                    9 +
                    targetCell -
                    i
                  }`
                )
                .classList.remove("boat");
              break;
          }
        }
      }
      if (event.target.id.slice(6, 8) === "") {
        if (Number(event.target.id.slice(5, 6)) + targetCell > 10) {
          for (let i = 0; i < targetCell; i++) {
            document.getElementById(`cell_${9 - i}`).style.background =
              "yellow";
            switch (targetCell) {
              case 4:
                document
                  .getElementById(`cell_${9 - i}`)
                  .classList.add("battleship");
                break;
              case 3:
                document
                  .getElementById(`cell_${9 - i}`)
                  .classList.add("destroyer");
                break;
              case 2:
                document
                  .getElementById(`cell_${9 - i}`)
                  .classList.add("cruiser");
                break;
              case 1:
                document.getElementById(`cell_${9 - i}`).classList.add("boat");
                break;
            }
            document.getElementById(
              `cell_${9 + targetCell - i}`
            ).style.background = "none";
            switch (targetCell) {
              case 4:
                document
                  .getElementById(`cell_${9 + targetCell - i}`)
                  .classList.remove("battleship");
                break;
              case 3:
                document
                  .getElementById(`cell_${9 + targetCell - i}`)
                  .classList.remove("destroyer");
                break;
              case 2:
                document
                  .getElementById(`cell_${9 + targetCell - i}`)
                  .classList.remove("cruiser");
                break;
              case 1:
                document
                  .getElementById(`cell_${9 + targetCell - i}`)
                  .classList.remove("boat");
                break;
            }
          }
        }
      }
      switch (targetCell) {
        case 4:
          document.querySelectorAll(".battleship").forEach((item) => {
            if (item.classList.contains("busy")) {
              document.querySelectorAll(".battleship").forEach((ship) => {
                ship.style.background = "red";
              });
            }
          });
          break;
        case 3:
          document.querySelectorAll(".destroyer").forEach((item) => {
            if (item.classList.contains("busy")) {
              document.querySelectorAll(".destroyer").forEach((ship) => {
                ship.style.background = "red";
              });
            }
          });
          break;
        case 2:
          document.querySelectorAll(".cruiser").forEach((item) => {
            if (item.classList.contains("busy")) {
              document.querySelectorAll(".cruiser").forEach((ship) => {
                ship.style.background = "red";
              });
            }
          });
          break;
        case 1:
          document.querySelectorAll(".boat").forEach((item) => {
            if (item.classList.contains("busy")) {
              document.querySelectorAll(".boat").forEach((ship) => {
                ship.style.background = "red";
              });
            }
          });
          break;
      }
    });
    // cell.addEventListener("dragleave", (event) => {
    //   if (Number(dragEnter.id.slice(5, 7)) + targetCell > 99) {
    //     for (let i = 0; i < targetCell; i++) {
    //       document.getElementById(`cell_${99 - i}`).style.background = "yellow";
    //       switch (targetCell) {
    //         case 4:
    //           document
    //             .getElementById(`cell_${99 - i}`)
    //             .classList.add("battleship");
    //           break;
    //         case 3:
    //           document
    //             .getElementById(`cell_${99 - i}`)
    //             .classList.add("destroyer");
    //           break;
    //         case 2:
    //           document
    //             .getElementById(`cell_${99 - i}`)
    //             .classList.add("cruiser");
    //           break;
    //         case 1:
    //           document.getElementById(`cell_${99 - i}`).classList.add("boat");
    //           break;
    //       }
    //     }
    //     return true;
    //   }
    //   for (let i = 0; i < targetCell; i++) {
    //     document.getElementById(
    //       `cell_${Number(dragEnter.id.slice(5, 7)) + i}`
    //     ).style.background = "yellow";
    //   }
    //   if (Number(dragEnter.id.slice(6, 8)) + targetCell > 9) {
    //     for (let i = 0; i < targetCell; i++) {
    //       document.getElementById(
    //         `cell_${Number(dragEnter.id.slice(5, 6)) * 10 + 9 - i}`
    //       ).style.background = "yellow";
    //       document.getElementById(
    //         `cell_${Number(dragEnter.id.slice(5, 6)) * 10 + 9 + targetCell - i}`
    //       ).style.background = "none";
    //     }
    //   }
    //   if (dragEnter.id.slice(6, 8) === "") {
    //     if (Number(dragEnter.id.slice(5, 6)) + targetCell > 9) {
    //       for (let i = 0; i < targetCell; i++) {
    //         document.getElementById(`cell_${9 - i}`).style.background =
    //           "yellow";
    //         document.getElementById(
    //           `cell_${9 + targetCell - i}`
    //         ).style.background = "none";
    //       }
    //     }
    //   }
    //   switch (targetCell) {
    //     case 4:
    //       document.querySelectorAll(".battleship").forEach((item) => {
    //         if (item.classList.contains("busy")) {
    //           document.querySelectorAll(".battleship").forEach((ship) => {
    //             ship.style.background = "red";
    //           });
    //         }
    //       });
    //       break;
    //     case 3:
    //       document.querySelectorAll(".destroyer").forEach((item) => {
    //         if (item.classList.contains("busy")) {
    //           document.querySelectorAll(".destroyer").forEach((ship) => {
    //             ship.style.background = "red";
    //           });
    //         }
    //       });
    //       break;
    //     case 2:
    //       document.querySelectorAll(".cruiser").forEach((item) => {
    //         if (item.classList.contains("busy")) {
    //           document.querySelectorAll(".cruiser").forEach((ship) => {
    //             ship.style.background = "red";
    //           });
    //         }
    //       });
    //       break;
    //     case 1:
    //       document.querySelectorAll(".boat").forEach((item) => {
    //         if (item.classList.contains("busy")) {
    //           document.querySelectorAll(".boat").forEach((ship) => {
    //             ship.style.background = "red";
    //           });
    //         }
    //       });
    //       break;
    //   }
    // });
    cell.addEventListener("dragover", (e) => e.preventDefault());
    cell.addEventListener("drop", (event) => {
      if (event.target.style.background === "red") return false;
      document.body.onmouseup = null;
      const shipImage = document.querySelectorAll(".shipImage");
      const copyShipImage = event.dataTransfer.getData("text/html");
      const copyShipImageId = copyShipImage.match(/\d/);
      const shipCount = document.querySelectorAll(".shipCount");
      shipCount[Number(copyShipImageId)].innerHTML =
        Number(shipCount[Number(copyShipImageId)].innerHTML) - 1;
      if (Number(shipCount[Number(copyShipImageId)].innerHTML) === 0) {
        shipImage[Number(copyShipImageId)].setAttribute("draggable", "false");
        shipImage[Number(copyShipImageId)].onmousedown = null;
        document.body.onmouseup = null;
      }
      let eventTarget;
      switch (targetCell) {
        case 4:
          eventTarget = document.querySelectorAll(".battleship");
          break;
        case 3:
          eventTarget = document.querySelectorAll(".destroyer");
          break;
        case 2:
          eventTarget = document.querySelectorAll(".cruiser");
          break;
        case 1:
          eventTarget = document.querySelectorAll(".boat");
          break;
      }
      eventTarget[0].innerHTML = event.dataTransfer.getData("text/html");
      eventTarget[0].firstChild.setAttribute("draggable", "false");
      eventTarget.forEach((item) => {
        item.classList.add('userShip')
        item.classList.add("busy");
        if (
          document.getElementById(`cell_${Number(item.id.slice(5, 7)) - 1}`) &&
          Number(item.id.slice(5, 7)) - Number(item.id.slice(5, 6))*10 !== 0 
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) - 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(`cell_${Number(item.id.slice(5, 7)) + 1}`)&&
          Number(item.id.slice(5, 7)) - Number(item.id.slice(5, 6))*10 !== 9 &&
          Number(item.id.slice(5, 7)) !==9
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) + 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(`cell_${Number(item.id.slice(5, 7)) + 10}`)
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) + 10}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(`cell_${Number(item.id.slice(5, 7)) - 10}`)
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) - 10}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `cell_${Number(item.id.slice(5, 7)) - 10 - 1}`
          ) &&
          Number(item.id.slice(5, 7)) - Number(item.id.slice(5, 6))*10 !== 0 
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) - 10 - 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `cell_${Number(item.id.slice(5, 7)) - 10 + 1}`
          )&&
          Number(item.id.slice(5, 7)) - Number(item.id.slice(5, 6))*10 !== 9 &&
          Number(item.id.slice(5, 7)) !==9
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) - 10 + 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `cell_${Number(item.id.slice(5, 7)) + 10 - 1}`
          ) &&
          Number(item.id.slice(5, 7)) - Number(item.id.slice(5, 6))*10 !== 0 
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) + 10 - 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `cell_${Number(item.id.slice(5, 7)) + 10 + 1}`
          )&&
          Number(item.id.slice(5, 7)) - Number(item.id.slice(5, 6))*10 !== 9 &&
          Number(item.id.slice(5, 7)) !==9
        ) {
          document
            .getElementById(`cell_${Number(item.id.slice(5, 7)) + 10 + 1}`)
            .classList.add("busy");
        }
      });
      document.querySelectorAll(".copyShipImage").forEach((item) => {
        item.style.left = "0%";
        item.style.top = "25%";
        item.style.pointerEvents = "none";
      });
      let count = 0;
      shipCount.forEach(item => {
        if (item.innerHTML == 0) count++
        if (count == 4) document.querySelector('.battleBtn').style.pointerEvents = "all";
      })
    });
  }
}



function createComputerField () {
  const battleBtn = document.querySelector('.battleBtn')
  battleBtn.innerHTML = 'НАЧАТЬ ЗАНОВО'
  battleBtn.onclick = restartBtn
  const gameTitle = document.querySelector('.gameTitle')
  gameTitle.innerHTML = 'Уничтожь вражескую флотилию!'
  const mainContainer = document.querySelector(".mainContainer");
  const computerField = document.createElement("div");
  computerField.classList.add("computerField");
  mainContainer.append(computerField);
  for (let i = 0; i < 100; i++) {
    const cell = document.createElement("div");
    cell.id = `computer_${i}`;
    cell.classList.add("computer");
    cell.onclick = (event) => {
      if (event.target.classList.contains('shipComputer')) {
      const fire = document.createElement('img')
      fire.setAttribute('src', '/assets/fire.png')
      fire.style.width = `${document.querySelector('.computer').clientWidth}` + 'px'
      event.target.append(fire)
      event.target.classList.add('fire')
      isDestroyShip('battleshipComputer', 0, 'battleshipImage')
      isDestroyShip('destroyerComputer0', 1, 'destroyerImage0')
      isDestroyShip('destroyerComputer1', 1, 'destroyerImage1')
      isDestroyShip('cruiserComputer0', 2, 'cruiserImage0')
      isDestroyShip('cruiserComputer1', 2, 'cruiserImage1')
      isDestroyShip('cruiserComputer2', 2, 'cruiserImage2')
      isDestroyShip('boatComputer0', 3, 'boatImage0')
      isDestroyShip('boatComputer1', 3, 'boatImage1')
      isDestroyShip('boatComputer2', 3, 'boatImage2')
      isDestroyShip('boatComputer3', 3, 'boatImage3')
          } else {
            const splash = document.createElement('img')
            splash.setAttribute('src', '/assets/splash.png')
            splash.style.width = `${document.querySelector('.computer').clientWidth}` + 'px'
            splash.style.height = `${document.querySelector('.computer').clientHeight}` + 'px'
            event.target.append(splash)
          }
        document.querySelectorAll('.computer').forEach(item => {
          item.style.pointerEvents = 'none'
        })
        setTimeout(()=> {
          const splash = document.createElement('img')
          splash.setAttribute('src', '/assets/splash.png')
          splash.style.height = `${document.querySelector('.computer').clientHeight}`+ 'px'
          splash.style.width = `${document.querySelector('.computer').clientWidth}`+ 'px'
          const fire = document.createElement('img')
          fire.setAttribute('src', '/assets/fire.png')
          fire.style.width = `${document.querySelector('.computer').clientWidth}` + 'px'
          let randomCellNumber = randomNumber(99)
          let randomCell = document.getElementById(`cell_${randomCellNumber}`)
          if (randomCell.classList.contains('userShip')) {
            if (randomCell.classList.contains('fire')) {
              do {
                randomCellNumber = randomNumber(99)
                randomCell = document.getElementById(`cell_${randomCellNumber}`)
              } while (randomCell.classList.contains('fire') || randomCell.classList.contains('splash'))
              if (randomCell.classList.contains('userShip')) {
                randomCell.classList.add('fire')
                randomCell.append(fire)
              } else {
                randomCell.classList.add('splash')
                randomCell.append(splash)
              }
            } else {
              randomCell.classList.add('fire')
              randomCell.append(fire)
            }
          }
          if (!randomCell.classList.contains('userShip')) {
            do {
              randomCellNumber = randomNumber(99)
              randomCell = document.getElementById(`cell_${randomCellNumber}`)
            } while (randomCell.classList.contains('splash') || randomCell.classList.contains('userShip'))
            randomCell.classList.add('splash')
            randomCell.append(splash)
          }
          let winnerUserCount = 0;
          let winnerComputerCount = 0;
          document.querySelectorAll('.computer').forEach(item => {
            if (item.classList.contains('fire')) winnerUserCount++
            item.style.pointerEvents = 'all'
          })
          if (winnerUserCount == 20) {
            createModal();
            createShadow();
            setTimeout(() => {
              createModalTitle("Поздравляю с победой");
              createModalButton('Начать заново', restart);
            }, 1000);
          }
          document.querySelectorAll('.cell').forEach(item => {
            if (item.classList.contains('fire')) winnerComputerCount++
            item.style.pointerEvents = 'all'
          })
          if (winnerComputerCount == 20) {
            createModal();
            createShadow();
            setTimeout(() => {
              createModalTitle("Повезет в другой раз");
              createModalButton('Начать заново', restart);
            }, 1000);
          }
        }, 1000)
      
    }
    computerField.append(cell);
  }
  let randomFirst, randomSecond;
  randomFirst = randomNumber(9);
  randomSecond = randomNumber(6);
  if (randomFirst == 0) randomFirst = '';
  if (randomSecond == 0 && randomFirst == 0) {
    do {
      randomSecond = randomNumber(6);
    } while(randomSecond !== 0)
  }
  for (let i =0; i < 4; i++) {
    document.getElementById(`computer_${randomFirst}${randomSecond+i}`).classList.add('battleshipComputer')
    document.getElementById(`computer_${randomFirst}${randomSecond+i}`).classList.add('shipComputer')
  }
  const shipImage = document.createElement('img')
    shipImage.setAttribute('src', '/assets/battleship.png')
    shipImage.style.width = `${4*document.querySelector('.computer').clientWidth}` + 'px'
    shipImage.classList.add('battleshipImage')
    shipImage.classList.add('shipComputerImage')
    document.getElementById(`computer_${randomFirst}${randomSecond}`).append(shipImage)
  busyFunction('battleshipComputer')
  for (let i =0; i < 2; i++) {
    randomFirst = randomNumber(9);
    randomSecond = randomNumber(7);
    if (randomFirst == 0) randomFirst = '';
    if (randomSecond == 0 && randomFirst == 0) {
      do {
        randomSecond = randomNumber(7);
      } while(randomSecond !== 0)
    }
    if (document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.contains('busy') ||
        document.getElementById(`computer_${randomFirst}${randomSecond+1}`).classList.contains('busy') ||
        document.getElementById(`computer_${randomFirst}${randomSecond+2}`).classList.contains('busy')) {
      do {
        randomFirst = randomNumber(9);
        randomSecond = randomNumber(7);
        if (randomFirst == 0) randomFirst = '';
        if (randomSecond == 0 && randomFirst == 0) {
          do {
            randomSecond = randomNumber(7);
          } while(randomSecond !== 0)
        }
      } while (document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.contains('busy')||
               document.getElementById(`computer_${randomFirst}${randomSecond+1}`).classList.contains('busy') ||
               document.getElementById(`computer_${randomFirst}${randomSecond+2}`).classList.contains('busy'))
    }
    for (let j =0; j < 3; j++) {
      document.getElementById(`computer_${randomFirst}${randomSecond+j}`).classList.add(`destroyerComputer${i}`)
      document.getElementById(`computer_${randomFirst}${randomSecond+j}`).classList.add('shipComputer')
    }
    const shipImage = document.createElement('img')
    shipImage.setAttribute('src', '/assets/destroyer.png')
    shipImage.style.width = `${3*document.querySelector('.computer').clientWidth}` + 'px'
    shipImage.classList.add(`destroyerImage${i}`)
    shipImage.classList.add('shipComputerImage')
    document.getElementById(`computer_${randomFirst}${randomSecond}`).append(shipImage)
    busyFunction(`destroyerComputer${i}`)
  }
  for (let i =0; i < 3; i++) {
    randomFirst = randomNumber(9);
    randomSecond = randomNumber(8);
    if (randomFirst == 0) randomFirst = '';
    if (randomSecond == 0 && randomFirst == 0) {
      do {
        randomSecond = randomNumber(8);
      } while(randomSecond !== 0)
    }
    if (document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.contains('busy') ||
       document.getElementById(`computer_${randomFirst}${randomSecond+1}`).classList.contains('busy')) {
      do {
        randomFirst = randomNumber(9);
        randomSecond = randomNumber(8);
        if (randomFirst == 0) randomFirst = '';
        if (randomSecond == 0 && randomFirst == 0) {
          do {
            randomSecond = randomNumber(8);
          } while(randomSecond !== 0)
        }
      } while (document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.contains('busy') ||
               document.getElementById(`computer_${randomFirst}${randomSecond+1}`).classList.contains('busy'))
    }
    for (let j =0; j < 2; j++) {
      document.getElementById(`computer_${randomFirst}${randomSecond+j}`).classList.add(`cruiserComputer${i}`)
      document.getElementById(`computer_${randomFirst}${randomSecond+j}`).classList.add('shipComputer')
    }
    const shipImage = document.createElement('img')
    shipImage.setAttribute('src', '/assets/cruiser.png')
    shipImage.style.width = `${2*document.querySelector('.computer').clientWidth}` + 'px'
    shipImage.classList.add(`cruiserImage${i}`)
    shipImage.classList.add('shipComputerImage')
    document.getElementById(`computer_${randomFirst}${randomSecond}`).append(shipImage)
    busyFunction(`cruiserComputer${i}`)
  }
  
  for (let i =0; i < 4; i++) {
    randomFirst = randomNumber(9);
    randomSecond = randomNumber(9);
    if (randomFirst == 0) randomFirst = '';
    if (randomSecond == 0 && randomFirst == 0) {
      do {
        randomSecond = randomNumber(9);
      } while(randomSecond !== 0)
    }
    if (document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.contains('busy')) {
      do {
        randomFirst = randomNumber(9);
        randomSecond = randomNumber(9);
        if (randomFirst == 0) randomFirst = '';
        if (randomSecond == 0 && randomFirst == 0) {
          do {
            randomSecond = randomNumber(9);
          } while(randomSecond !== 0)
        }
      } while (document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.contains('busy'))
    }
    document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.add(`boatComputer${i}`)
    document.getElementById(`computer_${randomFirst}${randomSecond}`).classList.add('shipComputer')
    const shipImage = document.createElement('img')
    shipImage.setAttribute('src', '/assets/boat.png')
    shipImage.style.width = `${document.querySelector('.computer').clientWidth}` + 'px'
    shipImage.classList.add(`boatImage${i}`)
    shipImage.classList.add('shipComputerImage')
    document.getElementById(`computer_${randomFirst}${randomSecond}`).append(shipImage)
    busyFunction(`boatComputer${i}`)
  }
}

function randomNumber(ID) {
  return Math.floor(Math.random() * ID) + 1;
}

function busyFunction (ship) {
  document.querySelectorAll(`.${ship}`).forEach(item => {
    item.classList.add("busy");
        if (
          document.getElementById(`computer_${Number(item.id.slice(9, 11)) - 1}`) &&
          Number(item.id.slice(9, 11)) - Number(item.id.slice(9, 10))*10 !== 0 
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) - 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(`computer_${Number(item.id.slice(9, 11)) + 1}`)&&
          Number(item.id.slice(9, 11)) - Number(item.id.slice(9, 10))*10 !== 9 &&
          Number(item.id.slice(9, 11)) !==9
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) + 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(`computer_${Number(item.id.slice(9, 11)) + 10}`)
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) + 10}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(`computer_${Number(item.id.slice(9, 11)) - 10}`)
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) - 10}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `computer_${Number(item.id.slice(9, 11)) - 10 - 1}`
          ) &&
          Number(item.id.slice(9, 11)) - Number(item.id.slice(9, 10))*10 !== 0 
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) - 10 - 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `computer_${Number(item.id.slice(9, 11)) - 10 + 1}`
          )&&
          Number(item.id.slice(9, 11)) - Number(item.id.slice(9, 10))*10 !== 9 &&
          Number(item.id.slice(9, 11)) !==9
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) - 10 + 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `computer_${Number(item.id.slice(9, 11)) + 10 - 1}`
          ) &&
          Number(item.id.slice(9, 11)) - Number(item.id.slice(9, 10))*10 !== 0 
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) + 10 - 1}`)
            .classList.add("busy");
        }
        if (
          document.getElementById(
            `computer_${Number(item.id.slice(9, 11)) + 10 + 1}`
          )&&
          Number(item.id.slice(9, 11)) - Number(item.id.slice(9, 10))*10 !== 9 &&
          Number(item.id.slice(9, 11)) !==9
        ) {
          document
            .getElementById(`computer_${Number(item.id.slice(9, 11)) + 10 + 1}`)
            .classList.add("busy");
        }
  })
}

function isDestroyShip (ship, type, image) {
  let shipCount = 0;
  let targetCount = 0;
  switch(type) {
    case 0: targetCount = 4; break;
    case 1: targetCount = 3; break;
    case 2: targetCount = 2; break;
    case 3: targetCount = 1; break;
  }
  document.querySelectorAll(`.${ship}`).forEach(item => {
    if (item.classList.contains('fire')) shipCount++
    if (shipCount == targetCount) {
      document.querySelector(`.${image}`).style.display = 'block'
    }
  })
}
function restartBtn () {
  document.body.removeChild(document.querySelector('.battleBtn'));
  document.body.removeChild(document.querySelector('.gameTitle'));
  document.body.removeChild(document.querySelector('.mainContainer'));
  createAlignmentOfForces();
}
function restart () {
    const modal = document.querySelector(".modal");
const modalTitle = document.querySelector(".modalTitle");
const modalButton = document.querySelector(".modalButton");
const shadow = document.querySelector(".shadow");
  modal.removeChild(modalTitle);
  modal.removeChild(modalButton);
  modal.classList.add("reverse");
  setTimeout(() => {
    document.body.removeChild(shadow);
    document.body.removeChild(document.querySelector('.battleBtn'));
    document.body.removeChild(document.querySelector('.gameTitle'));
    document.body.removeChild(document.querySelector('.mainContainer'));
    createAlignmentOfForces();
  }, 800);
}