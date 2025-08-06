import React, { Children } from "react";

import { Navigate } from "react-router";

import { isAuthenticated } from "../utils/auth";

const PrivateRoute = ({children}) => {
    return isAuthenticated() ? children : <Navigate to="/login"/>
};

export default PrivateRoute;