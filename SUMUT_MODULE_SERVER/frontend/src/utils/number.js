export function formatNumber(
    value,
    {
        locale = "id-ID",
        minimumFractionDigits = 0,
        maximumFractionDigits = 0,
    } = {}
) {
    if (value === null || value === undefined || isNaN(value)) {
        return "-";
    }

    return new Intl.NumberFormat(locale, {
        minimumFractionDigits,
        maximumFractionDigits,
    }).format(value);
}
