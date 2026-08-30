import { useEffect } from "react";
import {useDispatch} from "react-redux";
import {getOrganizerProfile} from "../api/organizerApi.js";
import {setOrganizer, clearOrganizer} from "../features/auth/organizerAuthSlice.js"

const OrganizerAuthLoader = () =>{
    const dispatch = useDispatch();

    useEffect(() => {
        const restoreOrganizer = async () => {
            try {
                const response  = await getOrganizerProfile();

                dispatch(setOrganizer(response.data));
                
            } catch (error) {
                dispatch(clearOrganizer());
            }
        }


        restoreOrganizer();
    },[dispatch]);

    return null;
}

export default OrganizerAuthLoader;