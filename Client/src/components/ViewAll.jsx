import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const ViewAll = () => {
  return (
    <div>
      <Link
        to="/tournaments"
        className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-white"
        style={{
          color: "#a78bfa",
          letterSpacing: "0.04em",
        }}
      >
        View All <ChevronRight className="size-4" />
      </Link>
    </div>
  );
};

export default ViewAll;
