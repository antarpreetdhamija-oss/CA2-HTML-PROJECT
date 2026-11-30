
const defaultEvents = [
      {
        id: 101,
        title: "DEVSTORM 24-Hour Hackathon",
        category: "Tech & Coding",
        date: "2026-12-08",
        time: "10:00 AM",
        venue: "Block 34 Auditorium",
        club: "Coding Ninjas LPU",
        coordinator: "Aarav Mehta (98140-44210)",
        rules: "Teams of 1-4 students. Bring your own laptop and college ID.",
        description: "Build real-world web and AI prototypes in 24 hours with live mentor reviews and cash prizes.",
        totalSeats: 80,
        bookedCount: 54
      },
      {
        id: 102,
        title: "Full-Stack & Cloud Deployment Bootcamp",
        category: "Workshop",
        date: "2026-12-03",
        time: "02:00 PM",
        venue: "Block 55 Lab 204",
        club: "Google Developer Group on Campus",
        coordinator: "Priya Nair (98765-33120)",
        rules: "Mandatory GitHub account. Limited lab PCs available.",
        description: "Hands-on session covering Git workflows, REST APIs, and live cloud hosting.",
        totalSeats: 30,
        bookedCount: 28
      },
      {
        id: 103,
        title: "Spectra Night: Battle of Bands",
        category: "Cultural",
        date: "2026-12-14",
        time: "05:30 PM",
        venue: "Shanti Devi Mittal Auditorium",
        club: "Spade EMS",
        coordinator: "Kabir Gill (98155-77211)",
        rules: "Entry closes 15 mins before showtime. Valid UMS pass required.",
        description: "Inter-hostel acoustic and rock band showdown followed by guest DJ performance.",
        totalSeats: 150,
        bookedCount: 150
      },
      {
        id: 104,
        title: "Valorant & BGMI Campus Showdown",
        category: "Sports & E-Sports",
        date: "2026-12-11",
        time: "11:00 AM",
        venue: "Baldev Raj Mittal Unipolis",
        club: "LPU E-Sports Arena",
        coordinator: "Devansh Rana (98880-66541)",
        rules: "Only registered LPU students allowed. Custom lobby codes shared on arrival.",
        description: "Knockout LAN qualifiers and grand finals on the main Unipolis stage.",
        totalSeats: 60,
        bookedCount: 24
      }
    ];

    let events = [];
    let bookings = [];
    let selectedCategory = "All";

    function saveAll() {
      localStorage.setItem("lpu_events", JSON.stringify(events));
      localStorage.setItem("lpu_bookings", JSON.stringify(bookings));
    }

    function loadAll() {
      events = JSON.parse(localStorage.getItem("lpu_events")) || JSON.parse(JSON.stringify(defaultEvents));
      bookings = JSON.parse(localStorage.getItem("lpu_bookings")) || [
        { passId: "LPU-EVT-4821", eventId: 101, name: "Rohan Sharma", regNo: "12604821", branch: "CSE", email: "rohan@lpu.in" }
      ];
      saveAll();
    }

    function comingSoon(featureName) {
      alert(featureName + " is currently being worked on and will be available soon.");
    }

    
    function showPage(pageId) {
      const pages = document.querySelectorAll(".page-section");
      for (let i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active");
      }
      document.getElementById(pageId).classList.add("active");

      const btns = document.querySelectorAll(".nav-btn");
      for (let i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
      }
      document.getElementById("nav-" + pageId).classList.add("active");
      refreshUI();
    }

    function updateHeaderStats() {
      let openSeats = 0;
      let bookedSeats = 0;
      let housefullCount = 0;

      for (let i = 0; i < events.length; i++) {
        const left = events[i].totalSeats - events[i].bookedCount;
        openSeats += left;
        bookedSeats += events[i].bookedCount;
        if (left <= 0) housefullCount++;
      }

      document.getElementById("statTotalEvents").textContent = events.length;
      document.getElementById("statOpenSeats").textContent = openSeats;
      document.getElementById("statBookedSeats").textContent = bookedSeats;
      document.getElementById("statHousefull").textContent = housefullCount;
      document.getElementById("passBadge").textContent = bookings.length;
    }

    
    function setCategory(cat, btnElement) {
      selectedCategory = cat;
      const pills = document.querySelectorAll(".pill-btn");
      for (let i = 0; i < pills.length; i++) {
        pills[i].classList.remove("active");
      }
      btnElement.classList.add("active");
      renderEvents();
    }

    function renderEvents() {
      const container = document.getElementById("eventsContainer");
      const query = document.getElementById("searchBox").value.toLowerCase();
      let html = "";

      for (let i = 0; i < events.length; i++) {
        const ev = events[i];
        const seatsLeft = ev.totalSeats - ev.bookedCount;
        const percent = Math.round((ev.bookedCount / ev.totalSeats) * 100);

        if (selectedCategory !== "All" && ev.category !== selectedCategory) continue;
        if (
          !ev.title.toLowerCase().includes(query) &&
          !ev.venue.toLowerCase().includes(query) &&
          !ev.club.toLowerCase().includes(query)
        ) {
          continue;
        }

        let badgeClass = "status-open";
        let badgeText = "OPEN";
        let barColor = "var(--green)";

        if (seatsLeft === 0) {
          badgeClass = "status-full";
          badgeText = "HOUSEFULL";
          barColor = "var(--red)";
        } else if (seatsLeft <= Math.ceil(ev.totalSeats * 0.25)) {
          badgeClass = "status-low";
          badgeText = "FILLING FAST";
          barColor = "var(--amber)";
        }

        const regBtn = seatsLeft === 0
          ? `<button class="btn btn-primary" disabled>Housefull</button>`
          : `<button class="btn btn-primary" onclick="openRegisterModal(${ev.id})">Register Now</button>`;

        html += `
          <div class="card">
            <div class="card-top">
              <span class="tag">${ev.category}</span>
              <span class="status-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div>
              <h3>${ev.title}</h3>
              <div class="meta-list">
                <div><strong>Club:</strong> ${ev.club}</div>
                <div><strong>When:</strong> ${ev.date} at ${ev.time}</div>
                <div><strong>Venue:</strong> ${ev.venue}</div>
              </div>
            </div>
            <div class="seat-meter">
              <div class="seat-labels">
                <span>Live Availability</span>
                <span>${seatsLeft} / ${ev.totalSeats} seats left</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${percent}%; background:${barColor};"></div>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn btn-outline" onclick="openDetailsModal(${ev.id})">View Details</button>
              ${regBtn}
            </div>
          </div>
        `;
      }

      container.innerHTML = html || `<div class="empty-state" style="grid-column:1/-1;">No campus events match your filter.</div>`;
    }

    function openDetailsModal(eventId) {
      let ev = null;
      for (let i = 0; i < events.length; i++) {
        if (events[i].id === eventId) ev = events[i];
      }
      if (!ev) return;

      const left = ev.totalSeats - ev.bookedCount;
      document.getElementById("detTitle").textContent = ev.title;
      document.getElementById("detBody").innerHTML = `
        <div class="meta-list" style="margin-bottom:14px;">
          <div><strong>Organized By:</strong> ${ev.club}</div>
          <div><strong>Date &amp; Time:</strong> ${ev.date} &bull; ${ev.time}</div>
          <div><strong>Venue:</strong> ${ev.venue}</div>
          <div><strong>Coordinator:</strong> ${ev.coordinator}</div>
          <div><strong>Seats Remaining:</strong> ${left} out of ${ev.totalSeats}</div>
        </div>
        <p style="font-size:14px; margin-bottom:12px;">${ev.description}</p>
        <div style="background:var(--bg-soft); padding:11px; border-radius:6px; font-size:13px; color:#d5dce6;">
          <strong>Eligibility &amp; Rules:</strong> ${ev.rules}
        </div>
      `;
      document.getElementById("detFoot").innerHTML = `
        <button class="btn btn-outline" onclick="closeModal('detailsModal')">Close</button>
        ${left > 0 ? `<button class="btn btn-primary" onclick="closeModal('detailsModal'); openRegisterModal(${ev.id});">Register Now</button>` : ""}
      `;
      document.getElementById("detailsModal").classList.add("open");
    }

    function openRegisterModal(eventId) {
      let ev = null;
      for (let i = 0; i < events.length; i++) {
        if (events[i].id === eventId) ev = events[i];
      }
      if (!ev || ev.bookedCount >= ev.totalSeats) {
        alert("Sorry, this event is already housefull!");
        return;
      }

      document.getElementById("bookingForm").reset();
      document.getElementById("regError").style.display = "none";
      document.getElementById("regEventId").value = ev.id;
      document.getElementById("regModalHeading").textContent = "Register: " + ev.title;
      document.getElementById("registerModal").classList.add("open");
    }

    function closeModal(id) {
      document.getElementById(id).classList.remove("open");
    }

    function registerStudent(e) {
      e.preventDefault();
      const eventId = Number(document.getElementById("regEventId").value);
      const name = document.getElementById("stuName").value.trim();
      const regNo = document.getElementById("stuRegNo").value.trim();
      const branch = document.getElementById("stuBranch").value;
      const email = document.getElementById("stuEmail").value.trim();
      const errBox = document.getElementById("regError");

      let ev = null;
      for (let i = 0; i < events.length; i++) {
        if (events[i].id === eventId) ev = events[i];
      }

      // Over-booking prevention check
      if (!ev || ev.bookedCount >= ev.totalSeats) {
        errBox.textContent = "Over-booking blocked: No seats remaining for this event.";
        errBox.style.display = "block";
        return;
      }

      
      if (regNo.length !== 8 || isNaN(regNo)) {
        errBox.textContent = "Please enter a valid 8-digit University Registration Number.";
        errBox.style.display = "block";
        return;
      }

  
      for (let i = 0; i < bookings.length; i++) {
        if (bookings[i].eventId === eventId && bookings[i].regNo === regNo) {
          errBox.textContent = "Registration Number " + regNo + " is already registered for this event.";
          errBox.style.display = "block";
          return;
        }
      }

      ev.bookedCount += 1;
      const passId = "LPU-EVT-" + Math.floor(1000 + Math.random() * 9000);
      bookings.unshift({ passId: passId, eventId: eventId, name: name, regNo: regNo, branch: branch, email: email });

      saveAll();
      refreshUI();
      closeModal("registerModal");
      openSlipModal(passId);
    }

    function openSlipModal(passId) {
      let pass = null;
      for (let i = 0; i < bookings.length; i++) {
        if (bookings[i].passId === passId) pass = bookings[i];
      }
      if (!pass) return;

      let ev = null;
      for (let i = 0; i < events.length; i++) {
        if (events[i].id === pass.eventId) ev = events[i];
      }

      document.getElementById("slipContent").innerHTML = `
        <div class="print-slip">
          <div class="slip-head">
            <div>
              <small style="font-weight:700; color:#374151;">LOVELY PROFESSIONAL UNIVERSITY</small>
              <h3 style="font-size:17px; margin-top:2px;">${ev ? ev.title : "Campus Event"}</h3>
            </div>
            <span style="background:#dcfce7; color:#166534; font-weight:700; font-size:12px; padding:4px 10px; border-radius:4px; height:fit-content;">CONFIRMED</span>
          </div>
          <div class="slip-grid">
            <div><span>Pass ID</span><strong>${pass.passId}</strong></div>
            <div><span>Registration No.</span><strong>${pass.regNo}</strong></div>
            <div><span>Student Name</span><strong>${pass.name}</strong></div>
            <div><span>School / Branch</span><strong>${pass.branch}</strong></div>
            <div><span>Date &amp; Time</span><strong>${ev ? ev.date + " (" + ev.time + ")" : "-"}</strong></div>
            <div><span>Venue</span><strong>${ev ? ev.venue : "-"}</strong></div>
          </div>
          <p style="margin-top:14px; padding-top:10px; border-top:1px dashed #9ca3af; font-size:12px; color:#4b5563;">
            Present this slip at the venue registration desk for attendance &amp; Duty Leave (DL) verification.
          </p>
        </div>
      `;
      document.getElementById("slipModal").classList.add("open");
    }

    function renderPasses() {
      const container = document.getElementById("passesContainer");
      const filterReg = document.getElementById("passSearchInput").value.trim();
      let html = "";

      for (let i = 0; i < bookings.length; i++) {
        const b = bookings[i];
        if (filterReg !== "" && !b.regNo.includes(filterReg)) continue;

        let ev = null;
        for (let j = 0; j < events.length; j++) {
          if (events[j].id === b.eventId) ev = events[j];
        }

        html += `
          <div class="card">
            <div class="card-top">
              <span class="tag">${b.passId}</span>
              <span class="status-badge status-open">CONFIRMED</span>
            </div>
            <div>
              <h3>${ev ? ev.title : "Campus Event"}</h3>
              <div class="meta-list">
                <div><strong>Student:</strong> ${b.name} (${b.regNo})</div>
                <div><strong>School:</strong> ${b.branch}</div>
                <div><strong>Venue:</strong> ${ev ? ev.venue + " • " + ev.date : "-"}</div>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn btn-outline" onclick="openSlipModal('${b.passId}')">View &amp; Print Slip</button>
              <button class="btn btn-danger" onclick="cancelSeat('${b.passId}')">Cancel Seat</button>
            </div>
          </div>
        `;
      }

      container.innerHTML = html || `<div class="empty-state" style="grid-column:1/-1;">No passes found. Register for an event to generate your slip!</div>`;
    }

    function cancelSeat(passId) {
      let idx = -1;
      for (let i = 0; i < bookings.length; i++) {
        if (bookings[i].passId === passId) idx = i;
      }
      if (idx === -1) return;

      const removed = bookings.splice(idx, 1)[0];
      for (let i = 0; i < events.length; i++) {
        if (events[i].id === removed.eventId && events[i].bookedCount > 0) {
          events[i].bookedCount -= 1;
        }
      }

      saveAll();
      refreshUI();
      alert("Pass canceled and seat returned to the available pool.");
    }

    
    function addNewEvent(e) {
      e.preventDefault();
      const newEv = {
        id: Date.now(),
        title: document.getElementById("evTitle").value.trim(),
        category: document.getElementById("evCategory").value,
        date: document.getElementById("evDate").value,
        time: document.getElementById("evTime").value.trim(),
        venue: document.getElementById("evVenue").value,
        club: document.getElementById("evClub").value.trim(),
        coordinator: document.getElementById("evCoord").value.trim(),
        rules: document.getElementById("evRules").value.trim(),
        description: document.getElementById("evDesc").value.trim(),
        totalSeats: Number(document.getElementById("evSeats").value),
        bookedCount: 0
      };

      events.unshift(newEv);
      saveAll();
      refreshUI();
      document.getElementById("newEventForm").reset();
      alert("Event published successfully!");
    }

    function adjustSeats(eventId, change) {
      for (let i = 0; i < events.length; i++) {
        if (events[i].id === eventId) {
          const nextSeats = events[i].totalSeats + change;
          if (nextSeats < events[i].bookedCount) {
            alert("Cannot reduce seats below booked count (" + events[i].bookedCount + ")!");
            return;
          }
          if (nextSeats < 5) return;
          events[i].totalSeats = nextSeats;
        }
      }
      saveAll();
      refreshUI();
    }

    function deleteEvent(eventId) {
      const updatedEvents = [];
      for (let i = 0; i < events.length; i++) {
        if (events[i].id !== eventId) {
          updatedEvents.push(events[i]);
        }
      }
      events = updatedEvents;

      const updatedBookings = [];
      for (let i = 0; i < bookings.length; i++) {
        if (bookings[i].eventId !== eventId) {
          updatedBookings.push(bookings[i]);
        }
      }
      bookings = updatedBookings;

      saveAll();
      refreshUI();
      alert("Event deleted.");
    }

    function renderAdminTable() {
      const adminBody = document.getElementById("adminEventsTable");
      const rosterBody = document.getElementById("rosterTable");

      let adminHtml = "";
      for (let i = 0; i < events.length; i++) {
        const ev = events[i];
        adminHtml += `
          <tr>
            <td><strong>${ev.title}</strong><br/><small style="color:var(--text-muted);">${ev.club}</small></td>
            <td><strong>${ev.bookedCount} / ${ev.totalSeats}</strong></td>
            <td>
              <button class="btn btn-outline btn-sm" onclick="adjustSeats(${ev.id}, -5)">-5</button>
              <button class="btn btn-outline btn-sm" onclick="adjustSeats(${ev.id}, 5)">+5</button>
            </td>
            <td><button class="btn btn-danger btn-sm" onclick="deleteEvent(${ev.id})">Delete</button></td>
          </tr>
        `;
      }

      let rosterHtml = "";
      for (let i = 0; i < bookings.length; i++) {
        const b = bookings[i];
        let evTitle = "Event";
        for (let j = 0; j < events.length; j++) {
          if (events[j].id === b.eventId) evTitle = events[j].title;
        }
        rosterHtml += `
          <tr>
            <td><span class="tag">${b.passId}</span></td>
            <td>${b.name}</td>
            <td>${b.regNo}</td>
            <td>${b.branch}</td>
            <td>${evTitle}</td>
          </tr>
        `;
      }

      adminBody.innerHTML = adminHtml;
      rosterBody.innerHTML = rosterHtml || `<tr><td colspan="5" style="color:var(--text-muted);">No students registered yet.</td></tr>`;
    }

    function toggleFaq(btn) {
      btn.parentElement.classList.toggle("open");
    }

    function resetDemoData() {
      localStorage.removeItem("lpu_events");
      localStorage.removeItem("lpu_bookings");
      loadAll();
      refreshUI();
      alert("Demo data restored to defaults.");
    }

    function refreshUI() {
      updateHeaderStats();
      renderEvents();
      renderPasses();
      renderAdminTable();
    }

    window.onload = function () {
      loadAll();
      refreshUI();
};