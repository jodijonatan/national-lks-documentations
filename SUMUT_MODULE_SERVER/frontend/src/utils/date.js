export function formatDateDisplay(value) {
    if (!value) return "-";
    
    // 1. If it's a database datetime string like "2026-07-19 15:00:00" or similar local format (without offset)
    if (typeof value === 'string') {
        const localMatch = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})(?:\.\d+)?$/);
        if (localMatch) {
            const year = parseInt(localMatch[1], 10);
            const monthIdx = parseInt(localMatch[2], 10) - 1;
            const day = parseInt(localMatch[3], 10);
            let hours = parseInt(localMatch[4], 10);
            const minutes = localMatch[5];
            
            const months = [
                "January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"
            ];
            const month = months[monthIdx];
            const ampm = hours >= 12 ? "PM" : "AM";
            hours = hours % 12;
            hours = hours ? hours : 12; // hour 0 should be 12
            const formattedHours = String(hours).padStart(2, "0");
            
            return `${month} ${day}, ${year} at ${formattedHours}:${minutes} ${ampm}`;
        }
    }

    // 2. If it's an ISO UTC string (e.g. contains 'Z' or offset like "+00:00")
    const utcDate = new Date(value);
    if (!isNaN(utcDate.getTime())) {
        // Convert the UTC time to Asia/Jakarta (UTC+7)
        const jakartaOffset = 7 * 60 * 60 * 1000;
        const date = new Date(utcDate.getTime() + jakartaOffset);
        
        const months = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        const month = months[date.getUTCMonth()];
        const day = date.getUTCDate();
        const year = date.getUTCFullYear();

        let hours = date.getUTCHours();
        const minutes = String(date.getUTCMinutes()).padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours ? hours : 12;
        const formattedHours = String(hours).padStart(2, "0");

        return `${month} ${day}, ${year} at ${formattedHours}:${minutes} ${ampm}`;
    }
    
    // 3. Fallback
    const normalizedValue = typeof value === 'string' && !value.includes('T') ? value.replace(' ', 'T') : value;
    const date = new Date(normalizedValue);
    if (isNaN(date.getTime())) {
        return "-";
    }

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    const formattedHours = String(hours).padStart(2, "0");

    return `${month} ${day}, ${year} at ${formattedHours}:${minutes} ${ampm}`;
}
