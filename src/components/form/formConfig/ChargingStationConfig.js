import { availableYears } from './data.js'

const stationTypes = [
  { value: 'U.S.', label: 'U.S. EVCS Data (2014–2024)' },
  { value: 'China', label: 'China EVCS Data (2015–2025)' },
  { value: 'Global', label: 'Global', separateRow: true }
]

function studyArea(code, label, places) {
  return {
    value: code,
    label,
    children: places.map(place => ({ value: place, label: place }))
  }
}

const china = studyArea('CN', 'China', [
  'Chinese mainland', 'Hong Kong (China)', 'Macao (China)', 'Taiwan (China)'
])
const usa = studyArea('US', 'the U.S.', ['United States'])
const europe = [
  'Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czech Republic', 'Denmark',
  'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland',
  'Italy', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands',
  'Norway', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden',
  'Switzerland', 'United Kingdom'
]

// Historical coverage follows data/eu_count.csv (2022) and the 2024 European station points.
const regionsByYear = {
  '2022': [china, usa, studyArea('EU', 'Europe', [
    ...europe, 'Albania', 'Belarus', 'Bosnia and Herzegovina', 'Moldova',
    'Monaco', 'Montenegro', 'North Macedonia', 'Ukraine'
  ].sort())],
  '2024': [china, usa, studyArea('EU', 'Europe', [...europe, 'Monaco', 'Turkey'].sort())],
  '2025': [
    china,
    usa,
    studyArea('EU', 'Europe', europe),
    studyArea('AS', 'Selected ASEAN', [
      'Brunei', 'Cambodia', 'Indonesia', 'Laos', 'Malaysia', 'Philippines',
      'Singapore', 'Thailand', 'Vietnam'
    ]),
    studyArea('OD', 'Other Developed Economies', [
      'Canada', 'Japan', 'South Korea', 'New Zealand', 'Australia'
    ]),
    studyArea('GS', 'Selected Global South Countries', ['Brazil', 'Mexico', 'South Africa'])
  ]
}

const hasGlobal = data => data.stationType.includes('Global')
const required = message => ({ required: true, type: 'array', min: 1, message, trigger: 'change' })

function regionField(year) {
  const options = regionsByYear[year]
  const allValues = options.flatMap(area => area.children.map(place => place.value))
  return {
    type: 'cascader',
    model: `regions${year}`,
    label: `${year} Regions`,
    visible: data => hasGlobal(data) && data.years.includes(year),
    options,
    allValues,
    props: {
      props: { emitPath: false },
      filterable: true,
      clearable: true,
      collapseTags: true,
      collapseTagsTooltip: true,
      showAllLevels: false,
      popperClass: 'evcs-region-picker'
    },
    placeholder: 'Select countries or regions',
    rules: required(`Please select at least one region for ${year}`),
    format: values => {
      if (values.length === allValues.length) return `All ${allValues.length} countries or regions`
      return options.flatMap(area => {
        const selected = area.children.filter(place => values.includes(place.value))
        if (!selected.length) return []
        return [`${area.label} (${area.value}) — ${selected.map(place => place.label).join(', ')}`]
      }).join('\n')
    }
  }
}

export function createChargingStationConfig(label) {
  return {
    label,
    fields: [
      {
        type: 'checkbox-group',
        model: 'stationType',
        label: 'Region Selection',
        options: stationTypes,
        rules: required('Please select at least one dataset'),
        format: values => stationTypes.filter(option => values.includes(option.value))
          .map(option => option.label).join(', ')
      },
      {
        type: 'checkbox-group',
        model: 'years',
        label: 'Years',
        visible: hasGlobal,
        options: availableYears,
        rules: required('Please select at least one year'),
        format: years => [...years].sort().join(', ')
      },
      ...availableYears.map(regionField)
    ]
  }
}
