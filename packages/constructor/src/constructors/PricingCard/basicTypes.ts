/** Feature of a plan / Возможность тарифа */
export type PricingCardFeature = {
  /** Text of the feature / Текст возможности */
  label: string
  /** Whether the plan includes the feature, true by default / Входит ли возможность в тариф, по умолчанию true */
  included?: boolean
}

/** Feature of a plan or only its text / Возможность тарифа или только её текст */
export type PricingCardFeatureValue = string | PricingCardFeature

/** Feature prepared for rendering / Возможность, подготовленная для рендеринга */
export type PricingCardFeatureItem = Required<PricingCardFeature> & {
  /** Position in the list / Позиция в списке */
  index: number
}
