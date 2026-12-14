/**
 * Sort payment accounts so any EasyPaisa account appears first,
 * preserving the relative order of all other accounts.
 */
export function sortAccountsEasyPaisaFirst(accounts = []) {
    return [...accounts].sort((a, b) => {
        const aIsEasyPaisa = a?.name?.toLowerCase().includes('easypaisa') ? 0 : 1;
        const bIsEasyPaisa = b?.name?.toLowerCase().includes('easypaisa') ? 0 : 1;
        return aIsEasyPaisa - bIsEasyPaisa;
    });
}
