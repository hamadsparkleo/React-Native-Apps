import {useCallback, useState, useRef} from "react";
import { apiGet, isApiSuccess } from "../../services/api";
import { ZEN_QUOTES_TODAY_URL } from "../../constants/apiConfig";
import { parseQuoteApiResponse } from "../../models";

export function useHomeScreen () {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [numberOfQuotesDisplayed, setNumberOfQuotesDisplayed] = useState(0);

  const numberOfApiCalls = useRef(0);

  const getApiResponse = useCallback(async ()=>{
    try{
     
      setLoading(true);
      setError("");
      const apiResponse = await apiGet(ZEN_QUOTES_TODAY_URL);
      numberOfApiCalls.current++;
      if(isApiSuccess(apiResponse)){
        const data = parseQuoteApiResponse(apiResponse.data)[0];
        if(data){
          setQuote(data.text);
          setAuthor(data.author);
          setNumberOfQuotesDisplayed((prev) => prev + 1 );
          setLoading(false);
        } else{
          console.log("No data found in API response");
          setError("Failed to find data from API response");
        }
      } else{
        setError(apiResponse.message);
      }
    } catch(error){
      console.log("Error while fetching quote from API", error);
      setError(error as string);
      setLoading(false);
    
    } finally{
      setLoading(false);
      console.log("Number of API calls", numberOfApiCalls.current);
    }
  },[]);
  
  return {
    loading,
    error,
    quote,
    author,
    numberOfQuotesDisplayed,
    getApiResponse
  }
} 

