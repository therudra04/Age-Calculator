function calculateAge() {
    const birthDate = document.getElementById("date").value;
    const result = document.getElementById("result");

    if (!birthDate) {
        result.innerHTML = "Please select your birth date.";
        return;
    }

    const birth = new Date(birthDate);
    const today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    // Adjust if days are negative
    if (days < 0) {
        months--;
        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0,
        );
        days += previousMonth.getDate();
    }

    // Adjust if months are negative
    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML = `You are ${years} years, ${months} months, and ${days} days old.`;
}
