export interface Review {
  id: number
  customerName: string
  rating: number
  review: string
  product: string
  date: string
  avatarInitials: string
}

const reviews: Array<Review> = [
  {
    id: 1,
    customerName: 'Achieng Otieno',
    rating: 5,
    review: 'The Kikoy Wrap Dress is absolutely stunning! I wore it to a garden party in Karen and received so many compliments. The fabric is light and breathable — perfect for our Nairobi sun. Delivery was super fast too, barely 3 hours!',
    product: 'Kikoy Wrap Dress',
    date: '2024-05-12',
    avatarInitials: 'AO',
  },
  {
    id: 2,
    customerName: 'Wanjiru Kamau',
    rating: 5,
    review: 'I was a little sceptical ordering shoes online but the Nairobi Strappy Heels fit perfectly. I ordered my usual size 38 and they were spot on. The leather feels premium and the block heel is actually comfortable — I wore them for 6 hours at an event!',
    product: 'Nairobi Strappy Heels',
    date: '2024-05-28',
    avatarInitials: 'WK',
  },
  {
    id: 3,
    customerName: 'Fatuma Abdi',
    rating: 5,
    review: 'The Maasai Beaded Choker is a work of art. I have gotten so many DMs since I posted a pic on Instagram. Ordered via WhatsApp and the process was SO smooth — paid via M-Pesa and it arrived the same afternoon.',
    product: 'Maasai Beaded Choker',
    date: '2024-06-01',
    avatarInitials: 'FA',
  },
  {
    id: 4,
    customerName: 'Njambi Githure',
    rating: 4,
    review: 'The Savannah Leather Tote is gorgeous and very well made. Fits my 13" laptop plus all my essentials. Took off one star only because I wanted it faster but same-day delivery to Rongai is still impressive honestly.',
    product: 'Savannah Leather Tote',
    date: '2024-06-03',
    avatarInitials: 'NG',
  },
  {
    id: 5,
    customerName: 'Zawadi Mwangi',
    rating: 5,
    review: 'Been buying from Glowing Delivered for 4 months now. The quality never disappoints. The Wide-Leg Linen Trousers in Terracotta are my absolute summer staple. Customer service on WhatsApp is so responsive and friendly!',
    product: 'Wide-Leg Linen Trousers',
    date: '2024-06-05',
    avatarInitials: 'ZM',
  },
]

export default reviews
