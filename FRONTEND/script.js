// ==============================
// Elements
// ==============================

const form = document.getElementById("invoiceForm");

const uploadBox = document.querySelector(".upload-box");
const uploadInput = document.getElementById("invoice");

const loading = document.getElementById("loading");
const result = document.getElementById("result");

const vendor = document.getElementById("vendor");
const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");
const dueDate = document.getElementById("dueDate");
const totalAmount = document.getElementById("totalAmount");
const statusText = document.getElementById("statusText");

// ==============================
// Currency Symbols
// ==============================

const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    CAD: "C$",
    JPY: "¥"
};

// ==============================
// Drag & Drop
// ==============================

uploadBox.addEventListener("dragover", (e) => {

    e.preventDefault();

    uploadBox.style.borderColor = "#3b82f6";

});

uploadBox.addEventListener("dragleave", () => {

    uploadBox.style.borderColor = "rgba(255,255,255,.25)";

});

uploadBox.addEventListener("drop", (e) => {

    e.preventDefault();

    uploadInput.files = e.dataTransfer.files;

    uploadBox.style.borderColor = "#3b82f6";

    if(uploadInput.files.length){

        document.querySelector(".upload-box h3").textContent =
        uploadInput.files[0].name;

    }

});

// ==============================
// File Picker
// ==============================

uploadInput.addEventListener("change",()=>{

    if(uploadInput.files.length){

        document.querySelector(".upload-box h3").textContent =
        uploadInput.files[0].name;

    }

});

// ==============================
// Submit
// ==============================

form.addEventListener("submit", async (e)=>{

    e.preventDefault();

    const pdf = uploadInput.files[0];

    const email = document.getElementById("email").value;

    if(!pdf){

        alert("Please upload an invoice PDF.");

        return;

    }

    loading.classList.remove("hidden");

    result.classList.add("hidden");

    const formData = new FormData();

    formData.append("invoice",pdf);

    formData.append("email",email);

    try{

        const response = await fetch("https://robojet.app.n8n.cloud/webhook-test/ab8a1941-921e-473d-a12e-b02d47a9452a",{

            method:"POST",

            body:formData

        });

        if(!response.ok){

            throw new Error("Something went wrong.");

        }

        const data = await response.json();

        loading.classList.add("hidden");

        result.classList.remove("hidden");

        // ------------------------
        // Vendor
        // ------------------------

        vendor.textContent =
        data.vendor_name || "Not Available";

        // ------------------------
        // Invoice Number
        // ------------------------

        invoiceNumber.textContent =
        data.invoice_number || "Not Available";

        // ------------------------
        // Invoice Date
        // ------------------------

        invoiceDate.textContent =
        data.invoice_date || "Not Available";

        // ------------------------
        // Due Date
        // ------------------------

        dueDate.textContent =
        data.due_date || "Not Available";

        // ------------------------
        // Total
        // ------------------------

        const symbol =
        currencySymbols[data.currency] || "";

        const total =
        Number(data.total_amount).toFixed(2);

        totalAmount.textContent =
        symbol + total;

        // ------------------------
        // Status
        // ------------------------

        statusText.className = "status-badge";

        const status =
        (data.payment_status || "").toLowerCase();

        if(status==="paid"){

            statusText.classList.add("status-paid");

            statusText.textContent="🟢 Paid";

        }

        else if(status==="pending"){

            statusText.classList.add("status-pending");

            statusText.textContent="🟡 Pending";

        }

        else{

            statusText.classList.add("status-overdue");

            statusText.textContent="🔴 Overdue";

        }

        form.reset();

        document.querySelector(".upload-box h3").textContent =
        "Drag & Drop Invoice PDF";

    }

    catch(error){

        console.error(error);

        loading.classList.add("hidden");

        alert("Unable to process invoice.");

    }

});