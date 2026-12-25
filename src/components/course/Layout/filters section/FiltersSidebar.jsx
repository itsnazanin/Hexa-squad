
import filterIcon from '../../../../assets/images/filter.svg'
import trashIcon from '../../../../assets/images/trash.svg'
import { useTranslation } from 'react-i18next'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "../../../ui/accordion"

import PriceRange from "../../../../components/course/Layout/filters section/PriceRange"
import CourseType from "../../../../components/course/Layout/filters section/CourseType"
import TeacherSelect from "../../../../components/course/Layout/filters section/TeacherSelect"

const FiltersContent = ({ filters, setFilters, teachers, minPrice, maxPrice, reset }) => {

  const { t } = useTranslation()

  return (
    <>
      <div className="flex items-center justify-between rounded-2xl bg-[#ECEFF1] px-3 py-2">
        <div className="flex items-center gap-2">
          <img src={filterIcon} alt="" className="h-5 w-5" />
          <p>{t("courses.filters.title")}</p>
        </div>

        <button
          type="button"
          onClick={reset}
          className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F44336]"
        >
          <img src={trashIcon} alt="trash icon" className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 w-full rounded-2xl bg-white p-3 sm:p-4">
        <Accordion
          type="multiple"
          defaultValue={["price", "type", "teachers"]}
        >
          <AccordionItem value="price">
            <AccordionTrigger>{t("courses.filters.price")}</AccordionTrigger>
            <AccordionContent>
              <PriceRange
                value={filters?.price ?? [minPrice, maxPrice]}
                min={minPrice}
                max={maxPrice}
                onChange={(val) =>
                  setFilters(prev => ({ ...prev, price: val }))
                }
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="type">
            <AccordionTrigger>{t("courses.filters.courseType")}</AccordionTrigger>
            <AccordionContent>
              <CourseType
                value={filters?.type ?? { free: false, paid: false }}
                onChange={(val) =>
                  setFilters(prev => ({ ...prev, type: val }))
                }
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="teachers" className="last:border-none">
            <AccordionTrigger>{t("courses.filters.teachers")}</AccordionTrigger>
            <AccordionContent>
              <TeacherSelect
                teachers={teachers}
                selected={filters?.teachers ?? []}
                onChange={(val) =>
                  setFilters(prev => ({ ...prev, teachers: val }))
                }
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </>
  )
}

const FiltersSidebar = ({ filters, setFilters, teachers, minPrice, maxPrice, reset, isOpen, onClose }) => {
  const contentProps = {
    filters,
    setFilters,
    teachers,
    minPrice,
    maxPrice,
    reset,
  }

  const { t } = useTranslation()

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden h-fit w-full max-w-[280px] shrink-0 rounded-3xl bg-white p-3 shadow-lg lg:block">
        <FiltersContent {...contentProps} />
      </aside>

      {/* Mobile Bottom Sheet */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 lg:hidden"
          onClick={onClose}
        >
          <div
            className="flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white sm:max-w-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b px-4 py-3">
              <h3 className="font-semibold">{t("courses.filters.mobileTitle")}</h3>

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-lg"
              >
                ✕
              </button>
            </div>

            {/* Scrollable filters */}
            <div className="overflow-y-auto p-4">
              <FiltersContent {...contentProps} />
            </div>

            {/* Apply button */}
            <div className="border-t bg-white p-4">
              <button
                type="button"
                onClick={onClose}
                className="h-12 w-full rounded-xl bg-[#2196F3] font-medium text-white transition hover:bg-blue-600"
              >
               {t("courses.filters.apply")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default FiltersSidebar
