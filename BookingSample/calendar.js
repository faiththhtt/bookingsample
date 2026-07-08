const calendar = document.getElementById("calendar");
const monthNameEl = document.getElementById("monthName");
const modal = document.getElementById("modal");
const dateText = document.getElementById("dateText");

let currentMonth = 0; // January
let selectedDay = null;
let selectedMonth = null;
let bookings = {}; // bookings[month][day][hall]

const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const daysInMonth = [31,28,31,30,31,30,31,31,30,31,30,31];
const halls = ["Acacia Hall","Molave Hall","Chico Room","Duhat Room","Pool","Garden"];

// Draw calendar with weekday offset
function drawCalendar(month=currentMonth){
  calendar.innerHTML = "";
  monthNameEl.innerText = monthNames[month];
  const firstDay = new Date(2026, month, 1).getDay();

  // Empty slots for first week
  for(let i=0; i<firstDay; i++){
    let empty = document.createElement("div");
    empty.className = "day";
    calendar.appendChild(empty);
  }

  for(let d=1; d<=daysInMonth[month]; d++){
    let day = document.createElement("div");
    day.className = "day";
    day.innerHTML = `<strong>${d}</strong>`;

    halls.forEach(hall=>{
      let booking = bookings[month]?.[d]?.[hall];
      let status = booking?.status || "green";
      let label = status==="green"? "🟢 Available" : status==="yellow"? "🟡 Pencil" : "🔴 Booked";
      let clientInfo = booking ? `<br>${booking.event} @${booking.time}<br>${booking.client}<br>Down: ${booking.down}<br>Left: ${booking.left}` : "";
      day.innerHTML += `<div class="hall ${status}">${hall}: ${label}${clientInfo}</div>`;
    });

    day.onclick = ()=>openModal(d,month);
    calendar.appendChild(day);
  }
}

function prevMonth(){ currentMonth = (currentMonth+11)%12; drawCalendar(currentMonth); }
function nextMonth(){ currentMonth = (currentMonth+1)%12; drawCalendar(currentMonth); }

function openModal(day,month){
  selectedDay = day;
  selectedMonth = month;
  dateText.innerText = `${monthNames[month]} ${day}, 2026`;
  modal.style.display = "block";
}

function closeModal(){ modal.style.display = "none"; }

function saveBooking(){
  const hall = document.getElementById("hall").value;
  const status = document.getElementById("status").value;
  const eventType = document.getElementById("eventType").value;
  const eventTime = document.getElementById("eventTime").value || "00:00";
  const client = document.getElementById("clientName").value || "No Name";
  const down = parseFloat(document.getElementById("downPayment").value) || 0;
  const total = parseFloat(document.getElementById("totalPayment").value) || 0;
  const left = total - down;

  bookings[selectedMonth] ??= {};
  bookings[selectedMonth][selectedDay] ??= {};

  if(bookings[selectedMonth][selectedDay][hall]?.status==="red"){
    alert("Hall already fully booked!");
    return;
  }

  bookings[selectedMonth][selectedDay][hall] = {
    status,
    event: eventType,
    time: eventTime,
    client,
    down,
    left
  };
  closeModal();
  drawCalendar(currentMonth);
}

drawCalendar();
