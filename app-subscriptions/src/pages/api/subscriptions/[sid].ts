import { addMonths } from "date-fns";
import type { NextApiRequest, NextApiResponse } from "next";

const updateSubscription = (req: NextApiRequest, res: NextApiResponse) => {
  const id = req.query.sid;
  const period = req.body.period;

  // assume const sub = await prisma.subscription.findUnique({
  // where:{id},
  // include: {product:{include:{rentalPlans: true}}}
  // })
  //   if (period <= sub.rentalPeriod) console.log(req.body);
  //   console.log(req.query);
  const mockData2 = {
    id: "41af8909-6dab-4d81-b18f-d495c0fd7c6b",
    referenceId: "G-YKFLX6M6",
    createdAt: "2023-06-27T14:07:46.898Z",
    updatedAt: "2023-07-04T19:32:49.682Z",
    activatedAt: "2023-07-02T19:32:49.680Z",
    activeUntil: "2023-11-02T19:32:49.681Z",
    terminatedAt: null,
    terminationReason: null,
    terminationComment: null,
    rentalPeriod: 6,
    monthlyPrice: 8990,
    state: "ACTIVE",
    productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
    product: {
      id: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
      slug: "apple-smartphone-iphone-14-pro-max-6gb-128gb",
      title: "Apple iPhone 14 Pro Max - 128GB - Dual SIM",
      coreAttribute:
        '6.7" OLED, Triple Rear Camera, 6GB RAM, Apple A16Bionic, 5G',
      image: "gkqvy3mrt8s4gfakidf9.png",
      rentalPlans: [
        {
          id: "9f9e7cfd-d881-478d-b527-2220d7e31405",
          period: 1,
          price: 15990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "6549251c-e974-4eed-97d4-be97151844bf",
          period: 3,
          price: 11490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "49fd9c6a-d354-4bf7-b2a6-ec3644acedb8",
          period: 6,
          price: 8990,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
        {
          id: "050975e1-cbc2-4613-a4ad-93fab31a770d",
          period: 12,
          price: 7490,
          productId: "b79b8a3c-ec52-44ec-b753-1da0b82d593b",
        },
      ],
    },
  };

  //   if (req.method == "GET") {
  //     const individualSub = await prisma.subscription.findUnique({
  //       where: { id },
  //       include: { product: { include: { rentalPlan: true } } },
  //     });
  //     res.status(200).json(individualSub);
  //   }

  if ((req.method = "PATCH")) {
    //     const individualSub = await prisma.findUnique({
    //       where: { id },
    //       include: { product: { include: { rentalPlan: true } } },
    //     });
    //    const  desiredPlan = individualSub.rentalPeriod((p) => p.period ==period ? p);
    //     const updated = await prisma.update({
    //       activeUntil: addMonths(individualSub.activatedAt, period),
    //       rentalPeriod: period,
    //       monthlyPrice: desiredPlan.price,
    //     });
    //     res.status(200).json(updated);
    res.status(200).json(mockData2);
  }
};

export default updateSubscription;
