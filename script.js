function calculateAge() {
    const result = document.getElementById("result");
    result.innerText = ""; // clear previous message

    const dayStr = document.getElementById("day").value.trim();
    const monthStr = document.getElementById("month").value.trim();
    const yearStr = document.getElementById("year").value.trim();

    if (!dayStr || !monthStr || !yearStr) {
      result.innerText = "⚠️ Please enter Day, Month and Year.";
      return;
    }

    const day = Number(dayStr);
    const month = Number(monthStr); 
    const year = Number(yearStr);
  
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      result.innerText = "⚠️ Use whole numbers for day, month and year.";
      return;
    }
  
    const today = new Date();
    const currentYear = today.getFullYear();
  
    if (year < 1900 || year > currentYear) {
      result.innerText = `⚠️ Enter a year between 1900 and ${currentYear}.`;
      return;
    }
  
    if (month < 1 || month > 12) {
      result.innerText = "⚠️ Month must be between 1 and 12.";
      return;
    }
  
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day < 1 || day > daysInMonth) {
      result.innerText = `⚠️ Day must be between 1 and ${daysInMonth} for month ${month}.`;
      return;
    }
  
    const dob = new Date(year, month - 1, day); 
    if (dob > today) {
      result.innerText = "⚠️ Date of birth cannot be in the future.";
      return;
    }
  
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();
  
    if (days < 0) {
      months--;
      const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      days += prevMonthLastDay;
    }
  
    if (months < 0) {
      years--;
      months += 12;
    }
  
    result.innerText = `🎉 Your Age: ${years} years, ${months} months, and ${days} days`;
  }
  