// Membuat Table
const STORAGE_KEY = "siplay_data_layanan";

const tableBody = document.getElementById("tableBody");
const emptyState = document.getElementById("emptyState");
const dataTable = document.getElementById("dataTable");

function tampilkanData() {

    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    tableBody.innerHTML = "";

    if (data.length === 0) {

        dataTable.style.display = "none";
        emptyState.style.display = "block";
        return;
    }

    dataTable.style.display = "table";
    emptyState.style.display = "none";

    data.forEach((item, index) => {

        tableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.nim}</td>
                <td>${item.jenisLayanan}</td>
                <td>${item.keterangan}</td>
                <td>
                    <button onclick="hapusData(${item.id})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });

}

function hapusData(id) {

    let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    data = data.filter(item => item.id !== id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    tampilkanData();

}

tampilkanData();