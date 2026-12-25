import { Checkbox } from "@/components/ui/checkbox";
import { useTranslation } from "react-i18next";

const CourseType = ({ value, onChange }) => {

  const { t } = useTranslation()

  return (
    <div className="space-y-3 px-2">
      <div className="flex items-center gap-2">
        <Checkbox
          checked={value.free}
          onCheckedChange={(checked) =>
            onChange({ ...value, free: checked })
          }
        />
        <span>{t("courses.freeType")}</span>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          checked={value.paid}
          onCheckedChange={(checked) =>
            onChange({ ...value, paid: checked })
          }
        />
        <span>{t("courses.paidType")}</span>
      </div>
    </div>
  );
};

export default CourseType;
