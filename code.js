let currentTarget = null;
let stream = null;
let capturedData = null;

function openCamera(targetId) {
  currentTarget = targetId;
  const overlay = document.getElementById("cameraOverlay");
  overlay.style.display = "flex";

  navigator.mediaDevices.getUserMedia({ video: true })
    .then(s => {
      stream = s;
      document.getElementById("cameraPreview").srcObject = stream;
    })
    .catch(err => alert("Camera error: " + err));
}

function capturePhoto() {
  const video = document.getElementById("cameraPreview");
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);

  capturedData = canvas.toDataURL("image/png");

  // Stop camera
  stream.getTracks().forEach(track => track.stop());

  // Hide camera, show confirmation
  document.getElementById("cameraOverlay").style.display = "none";
  document.getElementById("confirmOverlay").style.display = "flex";
  document.getElementById("capturedImage").src = capturedData;
}

function closeCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
  document.getElementById("cameraOverlay").style.display = "none";
}

function savePhoto() {
  const targetBox = document.getElementById(currentTarget);
  targetBox.innerHTML = `<img src="${capturedData}" alt="Captured">`;

  document.getElementById("confirmOverlay").style.display = "none";
}

function retryPhoto() {
  document.getElementById("confirmOverlay").style.display = "none";
  openCamera(currentTarget);
}

// On form submit
document.getElementById("bagForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Fill final card with values
  document.getElementById("finalName").innerText =
    "Name: " + document.querySelector("input[placeholder='Enter Full Name']").value;
  document.getElementById("finalPhone").innerText =
    "Phone: " + document.querySelector("input[placeholder='Enter Phone Number']").value;
  document.getElementById("finalTicketNo").innerText =
    "Ticket No: " + document.querySelector("input[placeholder='Enter Ticket Number']").value;

  // Add images
  let selfie = document.querySelector("#selfieBox img");
  let ticket = document.querySelector("#ticketBox img");
  let bag = document.querySelector("#bagBox img");

  if (selfie) {
    document.getElementById("finalSelfie").innerHTML = "";
    document.getElementById("finalSelfie").appendChild(selfie.cloneNode(true));
  }
  if (ticket) {
    document.getElementById("finalTicket").innerHTML = "";
    document.getElementById("finalTicket").appendChild(ticket.cloneNode(true));
  }
  if (bag) {
    document.getElementById("finalBag").innerHTML = "";
    document.getElementById("finalBag").appendChild(bag.cloneNode(true));
  }

  // Make finalCard visible for capture
  document.getElementById("finalCard").style.display = "block";

  // Generate screenshot
  html2canvas(document.getElementById("finalCard")).then(canvas => {
    const finalImage = document.getElementById("finalImage");
    finalImage.src = canvas.toDataURL("image/png");

    // Set download link
    const downloadLink = document.getElementById("downloadLink");
    downloadLink.href = finalImage.src;
    downloadLink.download = "bag_rakshyak.png";
    downloadLink.style.display = "inline-block";

    // Show overlay
    document.getElementById("finalOverlay").style.display = "flex";

    // Hide finalCard again
    document.getElementById("finalCard").style.display = "none";
  });
});

// Close overlay
document.getElementById("closeFinal").addEventListener("click", function() {
  document.getElementById("finalOverlay").style.display = "none";
});
