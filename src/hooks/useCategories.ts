import { useState, useEffect } from "react";
import type { Category } from "../types";
import { fetchCategories } from "../api/productApi";

export function useCategories(){
    
const [categories, setCategories] = useState<Category[]>([]);
const [categoriesError, setCategoriesError] = useState("");
const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);

useEffect(() => {
  const controllerCat = new AbortController();
  
  async function loadCategories(){
    try{
      const res = await fetchCategories(controllerCat.signal);
      if(!controllerCat.signal.aborted){
        setCategories(res);
      }
    }
    catch{
      if (!controllerCat.signal.aborted) {
        setCategoriesError("Не удалось загрузить категории");
      }
    }
     finally{
        if (!controllerCat.signal.aborted) {
        setIsCategoriesLoading(false);
      }
    }
  }

  loadCategories();
  return () => {
    controllerCat.abort()
  }
  
},  [])
    return {
        categories,
        categoriesError,
        isCategoriesLoading
    };
}
