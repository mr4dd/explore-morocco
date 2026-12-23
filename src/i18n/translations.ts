import { AppLanguage } from "@/context/account-context";

export const translations = {
  en: {
    map: "Map", explore: "Explore", favorites: "Favorites", trips: "Trips", account: "Account",
    save: "Save", saved: "Saved", signInSave: "Sign in to save destinations.",
    noDestinations: "No destinations available.", signInFavorites: "Sign in to view saved destinations.",
    noFavorites: "No saved destinations yet.", planTrip: "Plan a trip", tripName: "Trip name",
    destination: "Destination", startDate: "Start date", endDate: "End date",
    selectDate: "Select date", addTrip: "Add trip", yourTrips: "Your trips",
    noTrips: "No trips planned yet.", signInTrips: "Sign in to plan trips.",
    createAccount: "Create account", signIn: "Sign in", accountStored: "Your account is stored only on this device.",
    username: "Username", password: "Password", onDevice: "On-device account", settings: "Settings",
    theme: "Theme", language: "Language", signOut: "Sign out", categories: "Categories",
    bestTime: "Best time to visit", advice: "Advice", gallery: "Photo gallery",
    showDetails: "Show details", hideDetails: "Hide details", openStreetMap: "Map data © OpenStreetMap contributors",
  },
  fr: {
    map: "Carte", explore: "Explorer", favorites: "Favoris", trips: "Voyages", account: "Compte",
    save: "Enregistrer", saved: "Enregistré", signInSave: "Connectez-vous pour enregistrer des destinations.",
    noDestinations: "Aucune destination disponible.", signInFavorites: "Connectez-vous pour voir vos favoris.",
    noFavorites: "Aucune destination enregistrée.", planTrip: "Planifier un voyage", tripName: "Nom du voyage",
    destination: "Destination", startDate: "Date de début", endDate: "Date de fin",
    selectDate: "Choisir une date", addTrip: "Ajouter le voyage", yourTrips: "Vos voyages",
    noTrips: "Aucun voyage planifié.", signInTrips: "Connectez-vous pour planifier des voyages.",
    createAccount: "Créer un compte", signIn: "Se connecter", accountStored: "Votre compte est stocké uniquement sur cet appareil.",
    username: "Nom d'utilisateur", password: "Mot de passe", onDevice: "Compte sur cet appareil", settings: "Paramètres",
    theme: "Thème", language: "Langue", signOut: "Se déconnecter", categories: "Catégories",
    bestTime: "Meilleure période", advice: "Conseils", gallery: "Galerie photos",
    showDetails: "Voir les détails", hideDetails: "Masquer les détails", openStreetMap: "Données cartographiques © contributeurs OpenStreetMap",
  },
  ar: {
    map: "الخريطة", explore: "استكشف", favorites: "المفضلة", trips: "الرحلات", account: "الحساب",
    save: "حفظ", saved: "تم الحفظ", signInSave: "سجّل الدخول لحفظ الوجهات.",
    noDestinations: "لا توجد وجهات متاحة.", signInFavorites: "سجّل الدخول لعرض الوجهات المحفوظة.",
    noFavorites: "لا توجد وجهات محفوظة.", planTrip: "خطط لرحلة", tripName: "اسم الرحلة",
    destination: "الوجهة", startDate: "تاريخ البدء", endDate: "تاريخ الانتهاء",
    selectDate: "اختر تاريخًا", addTrip: "إضافة الرحلة", yourTrips: "رحلاتك",
    noTrips: "لا توجد رحلات مخططة.", signInTrips: "سجّل الدخول لتخطيط الرحلات.",
    createAccount: "إنشاء حساب", signIn: "تسجيل الدخول", accountStored: "يُحفظ حسابك على هذا الجهاز فقط.",
    username: "اسم المستخدم", password: "كلمة المرور", onDevice: "حساب على الجهاز", settings: "الإعدادات",
    theme: "السمة", language: "اللغة", signOut: "تسجيل الخروج", categories: "الفئات",
    bestTime: "أفضل وقت للزيارة", advice: "نصيحة", gallery: "معرض الصور",
    showDetails: "عرض التفاصيل", hideDetails: "إخفاء التفاصيل", openStreetMap: "بيانات الخريطة © مساهمو OpenStreetMap",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function translate(language: AppLanguage, key: TranslationKey) {
  return translations[language][key] ?? translations.en[key];
}
