import i18n from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {

    en: {
        translation: {
            "appTitle": "Tempature Over Time",
            "chooseRegion": "Choose Region",
            "chooseYear": "Choose Years",
            "chooseMonth": "Choose Month",
            "provinces": {
                "AB": "Alberta",
                "BC": "British Columbia",
                "MB": "Manitoba",
                "NB": "New Brunswick",
                "NL": "Newfoundland and Labrador",
                "NS": "Nova Scotia",
                "NT": "Northwest Territories",
                "NU": "Nunavut",
                "ON": "Ontario",
                "PE": "Prince Edward Island",
                "QC": "Quebec",
                "SK": "Saskatchewan",
                "YT": "Yukon"
            },
            "months": {
                "1": "January",
                "2": "February",
                "3": "March",
                "4": "April",
                "5": "May",
                "6": "June",
                "7": "July",
                "8": "August",
                "9": "September",
                "10": "October",
                "11": "November",
                "12": "December"
            },
            "barChartTitle": "Tempature increases for {{region}} from {{year1}} to {{year2}}",
            "lineChartTitle": "Tempature increases for {{month}} for {{region}} from {{year1}} to {{year2}}",
            "changeLang": "Français"
        }
    },
    fr: {
        translation: {
            "appTitle": "Température au fil du temps",
            "chooseRegion": "Choisir une région",
            "chooseYear": "Choisir les années",
            "chooseMonth": "Choisir un mois",
            "provinces": {
                "AB": "Alberta",
                "BC": "Colombie-Britannique",
                "MB": "Manitoba",
                "NB": "Nouveau-Brunswick",
                "NL": "Terre-Neuve-et-Labrador",
                "NS": "Nouvelle-Écosse",
                "NT": "Territoires du Nord-Ouest",
                "NU": "Nunavut",
                "ON": "Ontario",
                "PE": "Île-du-Prince-Édouard",
                "QC": "Québec",
                "SK": "Saskatchewan",
                "YT": "Yukon"
            },
            "months": {
                "1": "Janvier",
                "2": "Février",
                "3": "Mars",
                "4": "Avril",
                "5": "Mai",
                "6": "Juin",
                "7": "Juillet",
                "8": "Août",
                "9": "Septembre",
                "10": "Octobre",
                "11": "Novembre",
                "12": "Décembre"
            },
            "barChartTitle": "Variation de la température en pourcentage pour {{region}}, de {{year1}} à {{year2}}",
            "lineChartTitle": "Températures du mois de {{month}} pour {{region}} de {{year1}} à {{year2}}",
            "changeLang": "English"
        }
    }
}

i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: 'en',
    interpolation: { escapeValue: false }

})

export default i18n