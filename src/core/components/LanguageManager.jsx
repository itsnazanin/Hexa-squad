import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getDirection } from "../utils/direction";

const LanguageManager = () => {
    const { i18n } = useTranslation()

    useEffect(() => {
        const language = i18n.resolvedLanguage || "fa"
        const direction = getDirection(language)

        document.documentElement.lang = language
        document.documentElement.dir = direction
    },[i18n.resolvedLanguage])

    return null
}

export default LanguageManager
