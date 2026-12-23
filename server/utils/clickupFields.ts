/**
 * ClickUp custom-field IDs and option IDs for the All Leads list.
 *
 * GENERATED from the live list definition (GET /list/<id>/field) — do not hand-edit
 * the UUIDs. Regenerate if the AP team adds options or renames fields.
 *
 * Field types matter: ClickUp rejects or silently ignores a wrongly-shaped value.
 *   short_text / text / email / phone → plain string
 *   date                              → Unix epoch MILLISECONDS (number)
 *   checkbox                          → boolean
 *   drop_down                         → the OPTION's uuid (not its label)
 *   labels                            → ARRAY of option uuids (not labels)
 */

export const CF = {
  firstName: 'c2c3e3fe-7596-4cda-9ece-42d1fe5d9fd6',      // short_text
  lastName: '230e91a8-f830-4cc9-a8b4-ad8050d0a994',       // short_text
  consentGivenOn: 'fdf740f5-db24-4f5f-87c5-e860dd6c0952', // date  (epoch ms)
  consentCheckbox: 'c838d9fb-b86c-44c6-bf71-fc9ff6ee21cd',// checkbox
  dateOfAccident: 'dfef8751-72e9-47e1-927f-934c17bcb204', // date  (epoch ms)
  description: '8816d37f-5c05-4479-ac1c-6562682a47d8',    // text
  bestTimeToCall: '39076185-674f-4f32-8f56-6d5c73136bc5', // short_text
  bestDateTime: '3430e964-8dfc-413e-8b3d-290b5368028d',   // short_text
  email: 'a7dcf824-ac25-4d39-8801-054093c5ab57',          // email
  phone: 'cafd9a97-7e48-40eb-80d3-00cbd1958f5b',          // phone
  originator: 'cc4b9fce-8e3e-4431-9679-2b161aa63902',     // labels (array of ids)
  accidentState: 'f4ae277d-4b86-4dbe-9c30-6752cc8c8e37',  // drop_down (single id)

  // Out-of-state fields (shown only when the accident state is not Georgia). Same
  // fields the ClickUp "Out of State Lead Form" fills.
  hospital: 'b64139ac-09a7-4879-8f9a-d9346c522c42',       // short_text  "Hospital Visit?"
  injuries: '439d2d28-736f-4149-88d7-f38e6527cc40',       // text        "Description of Injuries"
  policeReport: '7dd9fef4-f94d-4562-b1c4-f02987e36cc0',   // short_text  "Police Report / Case #"
  address: '14f5ae45-4f03-49c4-954d-5445735b0eb8',        // text        "Residential or Mailing Address"
  primaryLanguage: '62013ab6-0a4b-41c0-b694-294bdbb91121',// drop_down   "Primary Language"
  additionalInfo: '95649bf0-5f45-4ecd-b90f-ff082a6437d0', // text        "Additional Info"

  // Filled from the link owner (see REP_CLICKUP), plus the consent method.
  submitterEmail: '28a15fe0-9420-44f6-86c3-86d45d4b8d6c', // email       "Submitter Email"
  originatorType: 'cf0b111d-9e95-4d15-998e-fb9e6a65de14', // drop_down   "Originator Type"
  consentMethod: '8d46eba1-b04d-4a67-acb7-18d4a0b111a8',  // drop_down   "Consent Method"
} as const

/** Primary Language drop_down — our stable form value → ClickUp option id. */
export const LANGUAGE_OPTION_IDS: Record<string, string> = {
  english: '1f68c7cf-668a-444f-a4fa-75825319567d',
  spanish: '3bd27703-cc79-48d3-b127-e0b1ba6b42c7',
  portuguese: 'da820f28-b630-48f7-a876-8a176287f736',
  russian: 'b16214b1-cd83-4f18-8018-375cf3c1105f',
  other: '506772e0-6559-4223-9a1f-70ead6514e81',
}

/** Accident State drop_down — option label → option id. 50 states + Puerto Rico. */
export const STATE_OPTION_IDS: Record<string, string> = {
  "Alabama": "becbe03a-aadf-4f57-999d-76e553b9c88c",
  "Alaska": "f260b63c-1502-40db-84b6-d88c9883ffe7",
  "Arizona": "d89f2b93-f759-45a7-9b9b-6e3437384d92",
  "Arkansas": "d2d6b6c6-cb62-42e4-a4eb-2723413c025b",
  "California": "316ec29e-4ab5-47e2-9e40-3ccd40efd655",
  "Colorado": "c6325216-6805-41c1-97e1-ebe693f0795e",
  "Connecticut": "ffeedee8-b379-4381-ac9d-2710eeac521a",
  "Delaware": "1ace0dcf-4a8e-45a3-a9f4-166de87d2122",
  "Florida": "ad67f07a-3cad-4da5-80c6-876e5f9dd760",
  "Georgia": "e3296f9c-cdc5-4408-a365-3d71ad381853",
  "Hawaii": "42f25930-90de-46d1-814f-9f7e10f5d969",
  "Idaho": "8fd9a63e-f58e-480d-9e8b-72e07433f8bd",
  "Illinois": "d23db04a-1f4c-45ca-9b4b-072920be663b",
  "Indiana": "8b126141-41f8-4840-b558-26970625e9df",
  "Iowa": "ad56542c-a74c-4c0e-96dc-61120aeb2edf",
  "Kansas": "6cbf36f6-a608-4e63-ae0d-b3a88c72c7f2",
  "Kentucky": "c163085a-a758-4174-ab2a-9a006a69e278",
  "Louisiana": "1da2ff60-06bf-4601-a804-613fb1332c65",
  "Maine": "e5f3d586-b552-48dd-8dca-98749484d0f1",
  "Maryland": "f3e66d66-a8aa-4292-ae3e-0eeaea4d1639",
  "Massachusetts": "1139c44d-3ce7-46ae-bc5e-45d04a6d0764",
  "Michigan": "389b6110-3cbf-4179-8a54-1316fb8e7511",
  "Minnesota": "a2881d51-8437-4084-9f7f-544da5d67e43",
  "Mississippi": "af49aece-64e6-442d-aa7e-78a58c73ae81",
  "Missouri": "442a22f5-6c0e-45fa-b0d6-1cf63883ca4a",
  "Montana": "438bcf2f-065c-46ff-b9fb-bd960fd2453d",
  "Nebraska": "22aded09-e96c-44d7-bb42-fadbf1981e6e",
  "Nevada": "02173449-48c4-40a3-b93b-116163b9b85f",
  "New Hampshire": "4a566559-7ac5-4ef6-a81d-3a122a5a1331",
  "New Jersey": "4fd60d24-fdb2-4808-a876-3ed384238676",
  "New Mexico": "dadaf38c-66e0-4828-8d66-0a1cce91b263",
  "New York": "04362e1f-f73e-4d91-aa59-f35f5be69236",
  "North Carolina": "b79fd84f-678d-431a-8d21-7ce506c0c73c",
  "North Dakota": "08075c75-36ed-4c15-bbaa-43f439460174",
  "Ohio": "457895cf-1d5d-4ec8-bd5f-6acf1cfb0cc3",
  "Oklahoma": "e0df5f28-3ba5-453b-b437-e27e12fa7239",
  "Oregon": "2d2fff54-db20-4a2f-a3e8-9a2d84bf9460",
  "Pennsylvania": "8320f921-e646-4151-ab8e-338f2bdd4844",
  "Rhode Island": "2c1f3a7c-fc06-43c6-8f24-828b4d8c18b4",
  "South Carolina": "97facee5-b7ed-4de1-afb0-b054954b2661",
  "South Dakota": "5b3a79bd-d64d-463e-9d1d-5c3ebdd05241",
  "Tennessee": "1c484cfc-c028-4b66-b772-99f64b134353",
  "Texas": "96dcf2c8-177c-438e-b59a-ce42fffa1eab",
  "Utah": "a1c132c6-ac10-4bbb-9bea-d0d2169ba47d",
  "Vermont": "beaf40b6-4ad6-44f2-b955-c9f0ac5b3c9d",
  "Virginia": "9d997c41-bcbf-40ec-a2bf-0a2fbf4265b6",
  "Washington": "b68bdcfa-388c-491b-a367-79fe0df1fad1",
  "West Virginia": "0cbe6dc8-fe37-4cc3-a681-eb9ac55660aa",
  "Wisconsin": "ea396a78-d46f-40a3-9a43-78e07667ec5b",
  "Wyoming": "99d55a05-3518-489b-a96e-59fc6224162d",
  "Puerto Rico": "7636f648-82e5-4173-8a23-b7090a1d5016"
}

/** Originator Type drop_down — the three types the AP team assigns to link owners. */
export const ORIGINATOR_TYPE_OPTION_IDS = {
  'brand-ambassador': '4515155a-43fd-4111-adef-4796c1653569',  // Brand Ambassador
  'employee-referral': 'a8a5be34-27dd-41b2-bd3c-8fb3832f8d0c', // Employee Referral
  'marketing-affiliates': '2660d2fe-e491-4a7b-9a67-aec7bb1e05ad', // Marketing Affiliates
} as const
export type OriginatorType = keyof typeof ORIGINATOR_TYPE_OPTION_IDS

/** Consent Method drop_down — every callback submission is a web form with a consent checkbox. */
export const CONSENT_METHOD_WEB_FORM = '14fb771b-2b24-47ae-91b7-70f55bc92a61' // "Web form"

/**
 * Per link owner (rep slug) → what their submissions fill in ClickUp:
 *   originator → "Originator(s) Name (Lead Source)" option id (labels field)
 *   email      → "Submitter Email" (the link owner's email)
 *   type       → "Originator Type"
 *
 * Source: the AP team's "Out of State Form - Personal Links" sheet, with every
 * Originator(s) Name option checked against the live ClickUp field. Where a
 * ClickUp option is spelled differently from the CMS, the comment names it.
 *
 * Anything missing stays unset — never guessed — and the rep TAG still carries
 * attribution. Still open:
 *   - carlos-solorzano, magally: no Originator(s) Name option in ClickUp, and the
 *     API can't create one. Add it in ClickUp, then paste its id here.
 *   - guadalupe-ramirez: no email, because the sheet marks the one listed as a
 *     guess (it belongs to "Guadalupe Arenas").
 *   - devora-garcia: no Originator(s) Name option; "Devora Perez" exists, unconfirmed.
 *   - alexander-burgos: no type yet; AP listed "Internal Team", not a ClickUp option.
 * Originator Type comes from the AP team's final sheet (Dec 2026).
 */
export const REP_CLICKUP: Record<string, { originator?: string; email?: string; type?: OriginatorType }> = {
  'abraham-lemus': { originator: '298c922d-89bf-4f1f-9bbe-72e1ab80dd64', type: 'marketing-affiliates' },
  'adriana-diaz': { originator: 'd88f7f04-f949-4d0b-a1d9-f5e56b9f494f', email: 'adriana@accidentprofessionals.com', type: 'brand-ambassador' },
  'alexander-burgos': { originator: 'cd64667b-594b-45ad-93e7-b3e2065fe8ad', email: 'alexander.burgos@accidentprofessionals.com' },  // type pending: AP said "Internal Team", which is not a ClickUp option
  'anabel-pire': { originator: '390714b5-3faf-4284-8632-49b6591aae81', type: 'marketing-affiliates' },
  'angel-s-body-shop': { originator: 'b33564de-097f-4ffd-bf66-72d9f0f37c5d', type: 'marketing-affiliates' },
  'angely-cantillo': { originator: '25df0fa8-0e95-4d80-9220-66c1ccdf8e3e', email: 'angely@accidentprofessionals.com', type: 'brand-ambassador' },
  'anyela-escalante': { originator: 'c6c05313-3185-4f63-8159-5c0f55f81347', type: 'marketing-affiliates' },
  'auto-revive-center-ramon': { originator: '140deff0-846d-4050-b50c-7126e419ed02', type: 'marketing-affiliates' },
  'carina-aspiazu': { originator: '4456f27a-0209-48ca-98f8-0c2a358dd44d', email: 'carina.aspiazu@accidentprofessionals.com', type: 'brand-ambassador' },  // ClickUp: Carina (Marta) Azpiazu
  'carlos-solorzano': { type: 'marketing-affiliates' },  // ClickUp: NO OPTION IN CLICKUP
  'chris-orellana': { originator: '8297ef42-bf2c-4b72-8685-1dd36d4edbd0', email: 'PR@accidentprofessionals.com', type: 'employee-referral' },
  'chris-solorzano': { originator: 'af391636-d899-4384-a60a-dc276646cd76', type: 'marketing-affiliates' },
  'daglymar-barrera': { originator: '09a57b15-fa91-4907-823e-fa9cee8ca1cd', type: 'marketing-affiliates' },
  'dainery-rivero': { originator: 'e0e85dba-14b2-410c-b88f-b05c3bb30718', type: 'marketing-affiliates' },
  'daniela-de-jongh': { originator: '82700418-f46d-4012-a846-ff4faf4d8888', email: 'daniela.dejongh@accidentprofessionals.com', type: 'brand-ambassador' },
  'devora-garcia': { email: 'devora@accidentprofessionals.com', type: 'brand-ambassador' },  // ClickUp: NO OPTION IN CLICKUP ("Devora Perez" exists: same person?)
  'deyaneth-flores': { originator: 'aef89a35-7d2c-461d-a4c5-30c1c64f78fd', type: 'marketing-affiliates' },
  'deymi-perez': { originator: '047443ea-d4dd-429d-8cc5-9020ad227bb1', email: 'deymi@accidentprofessionals.com', type: 'brand-ambassador' },
  'diana-herrera': { originator: '4cdffcf8-e271-4c84-9ca1-8ebdebf6be17', email: 'diana@accidentprofessionals.com', type: 'brand-ambassador' },
  'elaine-diaz': { originator: '2e4558bc-b997-4b60-a2df-29e8097ace32', email: 'elaine@accidentprofessionals.com', type: 'brand-ambassador' },
  'eliana-azuaje': { originator: '0006d5d4-e438-4bb1-8615-21dcd576e3f7', email: 'eliana@accidentprofessionals.com', type: 'brand-ambassador' },  // ClickUp: Eliana
  'emil-escuela': { originator: '77fedc13-fc2e-460a-ac1c-75f6db791f52', email: 'emil@accidentprofessionals.com', type: 'marketing-affiliates' },
  'erik-de-jesus': { originator: 'b2f8bdb5-66c9-4bf8-ab4c-cbe0f0d0515e', type: 'marketing-affiliates' },
  'evelin-vargas': { originator: '7992bb6d-abc1-4f6f-bd4a-46debba79d2d', type: 'marketing-affiliates' },
  'gestion-latina': { originator: '69df9431-7c9f-49ad-97c5-ce36a6e08f37', type: 'marketing-affiliates' },
  'guadalupe-ramirez': { originator: '3e10e3bf-a16a-4df6-a063-705982c11910', type: 'brand-ambassador' },
  'ingris-ariza': { originator: 'c8aa0e14-68ac-4639-9a9f-69a20dcf8785', email: 'ingris@accidentprofessionals.com', type: 'marketing-affiliates' },  // ClickUp: Ingris Vargas
  'jenny-de-faria': { originator: '8fbf41d8-0d24-4120-a350-b2752329102e', type: 'marketing-affiliates' },
  'joanna-mc-daniel': { originator: '905fa082-9154-4d6b-b2b3-06a9e87cfbbd', type: 'marketing-affiliates' },
  'josue-pineda': { originator: '270ddaeb-a63d-4a0b-be27-2827a4aaf90d', type: 'marketing-affiliates' },
  'juan-currial': { originator: '51558c56-3202-4a0d-b2b1-a446f6fa5a96', type: 'marketing-affiliates' },
  'kevin-morales': { originator: 'bd8a7d9e-efb4-4761-9bb5-c7af9adde7bf', email: 'kevin@accidentprofessionals.com', type: 'employee-referral' },
  'lorena-cabrera': { originator: 'fc9bb0dc-c286-479e-bbe4-947fd1db6a9c', email: 'lorena@accidentprofessionals.com', type: 'marketing-affiliates' },
  'luz-padilla': { originator: 'f44c9fee-d232-4365-8bdd-b42e155f2920', email: 'luz@accidentprofessionals.com', type: 'brand-ambassador' },
  'm-and-d-body-shop-damian': { originator: '71978834-bc7d-4704-b5e7-63d435b768bb', type: 'marketing-affiliates' },
  'magally': { type: 'brand-ambassador' },  // ClickUp: NO OPTION IN CLICKUP
  'maloa-morales': { originator: '3d076319-295f-4e36-a6e1-b3b667662f07', email: 'maloa@accidentprofessionals.com', type: 'brand-ambassador' },
  'maria-vera': { originator: 'bc97149f-bc0d-4158-90e0-932623e1d784', email: 'maria@accidentprofessionals.com', type: 'brand-ambassador' },
  'mariam-urbina': { originator: '4c890251-1d84-41a5-8909-beb843ebbe68', type: 'marketing-affiliates' },
  'martha-cordoba': { originator: 'd65de252-82e4-42a3-9f54-9a5d69af862a', email: 'martha@accidentprofessionals.com', type: 'marketing-affiliates' },
  'mayarit': { originator: 'b7533039-559b-42b7-960f-7905b5593d66', type: 'marketing-affiliates' },
  'michelle-escuela': { originator: 'b6706c6e-50ea-4153-aea9-4dbe46b44eec', email: 'michelle.escuela@accidentprofessionals.com', type: 'employee-referral' },
  'purvis-presha': { originator: '42208407-b9ab-4363-92a7-9d5a433437a8', type: 'marketing-affiliates' },
  'rita-finol': { originator: 'd25a84ff-f4ec-4a76-856a-24ed1d599b7c', email: 'promo@accidentprofessionals.com', type: 'brand-ambassador' },
  'rosario-viera': { originator: '5df51c52-a7df-463c-ab98-643c5929b9c2', email: 'rosario@accidentprofessionals.com', type: 'brand-ambassador' },
  'sairis-ochoa': { originator: '414374f0-08a0-4c5a-a7e5-0e4ef88748a7', email: 'sairis@accidentprofessionals.com', type: 'brand-ambassador' },
  'sara-naranjo': { originator: '537a50dc-209c-4139-9a37-b7860836ba14', email: 'sara.naranjo@accidentprofessionals.com', type: 'brand-ambassador' },
  'valeria-medina': { originator: '869e56bb-5f31-46f9-aaf9-75cc397511cb', type: 'brand-ambassador' },
  'yadira-cortez': { originator: 'dd1fd52f-43ea-43dc-9470-995c6ff167f6', email: 'yadira@accidentprofessionals.com', type: 'brand-ambassador' },
  'yessika-paez': { originator: 'b63ab70d-17f3-4008-92e1-f895e3c95605', email: 'operations@accidentprofessionals.com', type: 'employee-referral' },
  'yoli-gonzalez': { originator: '2c3c9bc8-1094-4c8d-a038-e6330e5eab34', type: 'marketing-affiliates' },
}
