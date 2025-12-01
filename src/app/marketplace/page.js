"use client";

import React from "react";
import { useUser } from "@clerk/nextjs";
import ProductListing from "./components/ProductListing";
import MarketplaceLanding from "./components/MarketplaceLanding";

const Marketplace = () => {
  const { isSignedIn } = useUser();

  return (
    <div className="font-sans bg-emerald-50 min-h-screen">
      {!isSignedIn ? <MarketplaceLanding /> : <ProductListing />}
    </div>
  );
};

export default Marketplace;
