// Booking form functionality

document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const dateInput = document.getElementById('date');
    const serviceSelect = document.getElementById('service');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    // Pre-select service if coming from service card
    const urlParams = new URLSearchParams(window.location.search);
    const serviceParam = urlParams.get('service');
    if (serviceParam) {
        serviceSelect.value = serviceParam;
    }

    // Handle form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const appointment = {
            id: Date.now().toString(),
            customerName: document.getElementById('customerName').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            email: document.getElementById('email').value.trim(),
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            notes: document.getElementById('notes').value.trim(),
            createdAt: new Date().toISOString()
        };

        // Validate date is not in the past
        const selectedDate = new Date(appointment.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            alert('Please select a future date.');
            return;
        }

        // Validate time slot is available (simple check - in real app, check against existing appointments)
        const existingAppointments = getAppointments();
        const isTimeSlotTaken = existingAppointments.some(apt => 
            apt.date === appointment.date && apt.time === appointment.time
        );

        if (isTimeSlotTaken) {
            if (!confirm('This time slot is already booked. Would you like to book anyway?')) {
                return;
            }
        }

        // Save appointment to localStorage
        saveAppointment(appointment);

        // Show success message
        showSuccessMessage('Appointment booked successfully! Redirecting to appointments page...');

        // Redirect to appointments page after 2 seconds
        setTimeout(() => {
            window.location.href = 'appointments.html';
        }, 2000);
    });

    // Format phone number input
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        // Remove non-numeric characters
        let value = e.target.value.replace(/\D/g, '');
        // Limit to 15 digits
        if (value.length > 15) {
            value = value.slice(0, 15);
        }
        e.target.value = value;
    });
});

// Save appointment to localStorage
function saveAppointment(appointment) {
    let appointments = getAppointments();
    appointments.push(appointment);
    localStorage.setItem('saloonAppointments', JSON.stringify(appointments));
}

// Get all appointments from localStorage
function getAppointments() {
    const appointments = localStorage.getItem('saloonAppointments');
    return appointments ? JSON.parse(appointments) : [];
}

// Show success message
function showSuccessMessage(message) {
    const formContainer = document.querySelector('.booking-form-container');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    formContainer.insertBefore(successDiv, bookingForm);
}
