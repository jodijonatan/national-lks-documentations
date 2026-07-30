export function formatCurrency(
    value,
    {
        locale = "id-ID",
        currency = "USD",
        minimumFractionDigits = 0,
        maximumFractionDigits = 0,
    } = {}
) {
    if (value === null || value === undefined || isNaN(value)) {
        return "-";
    }

    return new Intl.NumberFormat(locale, {
        style: "currency",
        currencyDisplay: "code",
        currency,
        minimumFractionDigits,
        maximumFractionDigits,
    }).format(value);
}
