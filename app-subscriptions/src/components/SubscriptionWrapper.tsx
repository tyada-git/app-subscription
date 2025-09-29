import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { format } from "date-fns";
import FormatCurrency from "../lib/currency";
import { CiCircleCheck } from "react-icons/ci";
import { MdBlockFlipped } from "react-icons/md";
import { SlClock } from "react-icons/sl";
import Button from "./Button";
import imageOptimizedUrl from "../lib/imageOptimizedUrl";
import { SubscriptionsData } from "../types";
import fetchy from "../lib/fetch";

// interface SubscriptionWrapperProps {
//   children: React.ReactNode;
// }
type getStatusProps = {
  sub: SubscriptionsData;
};
const SubscriptionWrapper: React.FC = () => {
  const [subscriptions, setSubscription] = useState<SubscriptionsData[]>([]);

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const res = await fetchy<SubscriptionsData[]>("/api/subscriptions");
        setSubscription(res);
      } catch (err) {
        console.log(err);
      }
    };
    fetchSubscriptions();
  }, []);

  const GetStatus: React.FC<getStatusProps> = ({ sub }) => {
    if (sub.state === "ACTIVE") {
      return (
        <div>
          <CiCircleCheck /> Active until{" "}
          {format(new Date(sub.activeUntil), "dd.MM.yyyy")}
        </div>
      );
    } else if (sub.state === "TERMINATED") {
      return (
        <div>
          <MdBlockFlipped /> Ended
        </div>
      );
    } else if (sub.state === "FULFILLING") {
      return (
        <div>
          <SlClock /> In Transit
        </div>
      );
    }
    return null;
  };

  const getExtendedPeriod = (sub: SubscriptionsData) => {
    const availableExtendedPeriod = sub.product.rentalPlans.filter(
      (p) => p.period > sub.rentalPeriod
    );
    console.log(availableExtendedPeriod);
    return availableExtendedPeriod;
  };

  const extendRentalPeriod = async (period: number, id: string) => {
    try {
      const data = await fetch(`/api/subscriptions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ period }),
      });
      const res: SubscriptionsData = await data.json();
      const updatedSubs = subscriptions.map((s) =>
        s.id === res.id ? { ...s, ...res } : s
      );
      setSubscription(updatedSubs);
    } catch (err) {
      console.log(err);
    }
  };

  const confirmModal = (period: number, price: number, id: string) => {
    const confirmed = confirm(
      `Are you sure you want to extend rental to ${period} months for ${price} per month?`
    );
    if (confirmed) {
      extendRentalPeriod(period, id);
    }
  };
  return (
    <>
      {subscriptions.map((sub) => {
        const { product, monthlyPrice, state } = sub;
        return (
          <Card key={`${sub.referenceId}-${state}`}>
            <ImageComponent
              style={{
                backgroundImage: `url(${imageOptimizedUrl(
                  "https://placehold.co/600x400"
                )})`,
              }}
            />
            <Content>
              <Title>{product.title}</Title>
              <GetStatus sub={sub} />
              <div>{FormatCurrency(monthlyPrice)} per month</div>
              {state === "ACTIVE" &&
                getExtendedPeriod(sub).map((p) => {
                  return (
                    <span key={`${sub.referenceId}-${p.id}`}>
                      <Button
                        text={`Extend Rental to ${p.period} for ${p.price} per month`}
                        onClick={() => confirmModal(p.period, p.price, sub.id)}
                        // extendRentalPeriod(p.period, sub.id)}
                      />{" "}
                    </span>
                  );
                })}
            </Content>
          </Card>
        );
      })}
    </>
  );
};

export default SubscriptionWrapper;

const ImageComponent = styled.div`
  width: 90px;
  height: 70px;
  background-size: cover;
  background-position: center;
  border-radius: 8px;
  margin-bottom: 8px;
`;

const Content = styled.div`
  margin-left: 20px;
`;

const Card = styled.div`
  max-width: 700px;
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  margin-top: 20px;
  display: flex;
  align-items: center;
  margin: 20px 0px 0px 30px;
`;

const Title = styled.div`
  font-weight: 700;
  font-size: 18px;
`;
