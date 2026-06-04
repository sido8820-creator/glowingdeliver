export interface DeliveryArea {
  area: string
  fee: number
  time: string
}

const deliveryAreas: Array<DeliveryArea> = [
  { area: 'CBD / City Centre', fee: 200, time: 'Same day by 6 pm' },
  { area: 'Westlands', fee: 200, time: 'Same day by 6 pm' },
  { area: 'Kilimani', fee: 200, time: 'Same day by 6 pm' },
  { area: 'Lavington', fee: 250, time: 'Same day by 6 pm' },
  { area: 'Hurlingham', fee: 250, time: 'Same day by 6 pm' },
  { area: 'Parklands', fee: 250, time: 'Same day by 6 pm' },
  { area: 'South B / South C', fee: 300, time: 'Same day by 6 pm' },
  { area: 'Embakasi / Utawala', fee: 350, time: 'Same day by 6 pm' },
  { area: 'Kasarani / Roysambu', fee: 350, time: 'Same day by 6 pm' },
  { area: 'Rongai / Ngong', fee: 400, time: 'Same day by 7 pm' },
  { area: 'Thika Road (up to Ruiru)', fee: 400, time: 'Same day by 7 pm' },
  { area: 'Karen / Langata', fee: 350, time: 'Same day by 6 pm' },
  { area: 'Outside Nairobi (other counties)', fee: 0, time: '1–3 business days via courier' },
]

export default deliveryAreas
