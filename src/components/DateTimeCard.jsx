import React from "react";

function DateTimeCard(){
    const now = new Date();

    const years = now.getFullYear();
    const months = now.getMonth() +1;
    const days = now.getDate();
    const hours = now.getHours(); 
    const minutes = now.getMinutes(); 

    const daysOfWeekNames = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"];
    const today = daysOfWeekNames[now.getDay()];

    return(
        <>
            <p>Aktualna data: {days}.{months}.{years}</p>
            <p>Aktualna godzina: {hours}:{minutes}</p> 
            <p>Aktualny dzien tygodnia: {today}</p>
        </>
    );
}

export default DateTimeCard;