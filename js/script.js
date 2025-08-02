document.getElementById('formDangKy').addEventListener('submit', function (e) {
  e.preventDefault();

  const hoTen = document.getElementById('hoten').value;
  const gioiTinh = document.getElementById('gioitinh').value;
  const sdt = document.getElementById('sdt').value;
  const ngaysinh = document.getElementById('ngaysinh').value;
  const diachi = document.getElementById('diachi').value;
  const khoaHocSelect = document.getElementById('khoahoc');
  const khoaHoc = khoaHocSelect.options[khoaHocSelect.selectedIndex].text;
  const hocPhi = khoaHoc.split('-')[1]?.trim() || '';

  const tableBody = document.querySelector("table tbody");
  const newRow = document.createElement("tr");
  const stt = tableBody.rows.length + 1;

  newRow.innerHTML = `
    <td>${stt}</td>
    <td>${hoTen}</td>
    <td>${gioiTinh}</td>
    <td>${sdt}</td>
    <td>${ngaysinh}</td>
    <td>${diachi}</td>
    <td>${khoaHoc.split('-')[0].trim()}</td>
    <td>${hocPhi}</td>
  `;

  tableBody.appendChild(newRow);
  this.reset();

  const modal = bootstrap.Modal.getInstance(document.getElementById('formModal'));
  modal.hide();
});
