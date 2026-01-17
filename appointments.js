// Appointments page functionality

document.addEventListener('DOMContentLoaded', function() {
    const appointmentsList = document.getElementById('appointmentsList');
    const filterService = document.getElementById('filterService');
    const filterDate = document.getElementById('filterDate');
    const clearFiltersBtn = document.getElementById('clearFilters');

    // Load and display appointments
    displayAppointments();

    // Filter functionality
    filterService.addEventListener('change', displayAppointments);
    filterDate.addEventListener('change', displayAppointments);
    clearFiltersBtn.addEventListener('click', function() {
        filterService.value = '';
        filterDate.value = '';
        displayAppointments();
    });
});

// Display appointments with filters
function displayAppointments() {
    const appointments = getAppointments();
    const filterService = document.getElementById('filterService').value;
    const filterDate = document.getElementById('filterDate').value;
    const appointmentsList = document.getElementById('appointmentsList');

    // Filter appointments
    let filteredAppointments = appointments;
    
    if (filterService) {
        filteredAppointments = filteredAppointments.filter(apt => apt.service === filterService);
    }
    
    if (filterDate) {
        filteredAppointments = filteredAppointments.filter(apt => apt.date === filterDate);
    }

    // Sort by date and time
    filteredAppointments.sort((a, b) => {
        const dateA = new Date(a.date + ' ' + a.time);
        const dateB = new Date(b.date + ' ' + b.time);
        return dateA - dateB;
    });

    // Clear list
    appointmentsList.innerHTML = '';

    // Display appointments or no appointments message
    if (filteredAppointments.length === 0) {
        const noAppointments = document.createElement('p');
        noAppointments.className = 'no-appointments';
        noAppointments.innerHTML = 'No appointments found. <a href="booking.html">Book your first appointment</a>';
        appointmentsList.appendChild(noAppointments);
        return;
    }

    // Create appointment cards
    filteredAppointments.forEach(appointment => {
        const card = createAppointmentCard(appointment);
        appointmentsList.appendChild(card);
    });
}

// Create appointment card element
function createAppointmentCard(appointment) {
    const card = document.createElement('div');
    card.className = 'appointment-card';
    
    // Format date
    const date = new Date(appointment.date);
    const formattedDate = date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });

    // Format time
    const time = formatTime(appointment.time);

    card.innerHTML = `
        <div class="appointment-info">
            <h3>${appointment.service}</h3>
            <div class="appointment-details">
                <p><strong>Customer:</strong> ${appointment.customerName}</p>
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${time}</p>
                <p><strong>Phone:</strong> ${appointment.phone}</p>
                <p><strong>Email:</strong> ${appointment.email}</p>
                ${appointment.notes ? `<p><strong>Notes:</strong> ${appointment.notes}</p>` : ''}
            </div>
        </div>
        <div class="appointment-actions">
            <button class="btn-delete" onclick="deleteAppointment('${appointment.id}')">Delete</button>
        </div>
    `;

    return card;
}

// Format time from 24-hour to 12-hour format
function formatTime(time24) {
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
}

// Delete appointment
function deleteAppointment(id) {
    if (confirm('Are you sure you want to delete this appointment?')) {
        let appointments = getAppointments();
        appointments = appointments.filter(apt => apt.id !== id);
        localStorage.setItem('saloonAppointments', JSON.stringify(appointments));
        displayAppointments();
    }
}

// Get all appointments from localStorage
function getAppointments() {
    const appointments = localStorage.getItem('saloonAppointments');
    return appointments ? JSON.parse(appointments) : [];
}
