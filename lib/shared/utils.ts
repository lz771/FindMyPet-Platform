export function formatDate(dateLastSeen: Date) {
    const year = dateLastSeen.getFullYear();
    let month: string | number = dateLastSeen.getMonth() + 1;
    let date: string | number = dateLastSeen.getDate();

    if (month < 10) month = "0" + String(month);
    if (date < 10) date = "0" + String(date);

    return `${year}-${month}-${date}`;
}

// Convert time into "just now" or "minutes/hours/days/months/years ago", based on the current time
export const convertTime = (date: Date) => {
    const currentDateTime = new Date();

    const sec = Math.floor((currentDateTime.getTime() - date.getTime()) / 1000);
    if (sec < 60) return "just now";

    const min = Math.floor(sec / 60)
    if (min < 60) return `${min} minute${min == 1 ? "" : "s"} ago`;

    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr} hour${hr == 1 ? "" : "s"} ago`;

    const days = Math.floor(hr / 24);
    if (days < 30) return `${days} day${days == 1 ? "" : "s"} ago`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months == 1 ? "" : "s"} ago`;

    const yr = Math.floor(months / 12);
    return `${yr} year${yr == 1 ? "" : "s"} ago`
}