const API = "http://localhost:3002";


document.getElementById("submitForm").onsubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("student_name", document.getElementById("student_name").value);
  formData.append("comment", document.getElementById("comment").value);
  formData.append("file", document.getElementById("file").files[0]);

  const res = await fetch(API + "/submit", {
    method: "POST",
    body: formData
  });

  alert("Homework submitted!");
  e.target.reset();
};


document.getElementById("loadBtn").onclick = async () => {
  const res = await fetch(API + "/homework");
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach((hw) => {
    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <strong>${hw.student_name}</strong><br>
      Comment: ${hw.comment || "—"}<br>
      File: ${
        hw.file_path
          ? `<a href="${API + hw.file_path}" target="_blank">Download</a>`
          : "No file"
      }<br>
      Score: ${hw.score ?? "Not graded"}<br><br>

      <input type="number" min="1" max="10" id="score-${hw.id}" placeholder="Score (1–10)">
      <button onclick="grade(${hw.id})">Save grade</button>
    `;

    list.appendChild(div);
  });
};


async function grade(id) {
  const score = document.getElementById(`score-${id}`).value;

  await fetch(API + "/grade/" + id, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ score })
  });

  alert("Score saved!");
}
