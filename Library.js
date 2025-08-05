let rowCount = 0;

function insRow(tableID) {
  const table = document.getElementById(tableID);
  const row = table.insertRow(-1);
  const name = document.getElementById("bookName").value;
  const author = document.getElementById("bookAuthor").value;
  const pages = document.getElementById("bookPages").value;
  const isRead = document.getElementById("checkbox").checked;
  const uuid = crypto.randomUUID();

  const values = [name, author, uuid, isRead, pages];

  values.forEach((val, i) => {
    const cell = row.insertCell(i);

    // Alternate row color
    row.style.backgroundColor = table.rows.length % 2 === 0 ? "white" : "#f0f0f0";

    if (i === 3) {
      const img = document.createElement("img");
      img.src = isRead ? "GALLERY/check_circle_25dp_EA3323_FILL0_wght400_GRAD0_opsz24.png" : "GALLERY/close_25dp_EA3323_FILL0_wght400_GRAD0_opsz24.png"; // ✅ your image path here
      img.alt = isRead ? "Read" : "Not Read";
      img.className = "icon-img";
      img.style.cursor = "pointer";

      // 🌀 Toggle image on click
      img.onclick = function () {
        const currentState = img.alt === "Read";
        img.alt = currentState ? "Not Read" : "Read";
        img.src = currentState ? "GALLERY/close_25dp_EA3323_FILL0_wght400_GRAD0_opsz24.png" : "GALLERY/check_circle_25dp_EA3323_FILL0_wght400_GRAD0_opsz24.png";
      };

      cell.appendChild(img);
    } else {
      cell.innerText = val;
    }
  });

  // Delete icon
  const delCell = row.insertCell(values.length);
  const delBtn = document.createElement("img");
  delBtn.src = "GALLERY/delete_forever_25dp_EA3323_FILL0_wght400_GRAD0_opsz24.png"; // ✅ your delete image path here
  delBtn.alt = "Delete";
  delBtn.className = "icon-img";
  delBtn.style.cursor = "pointer";
  delBtn.onclick = function () {
    table.deleteRow(row.rowIndex);
  };
  delCell.appendChild(delBtn);
}
