import { memo } from 'react';
import ProductView from '../../components/product-view/ProductView';
import { useFetch } from '../../hooks/useFetch';
import type { IResponse } from '../../types';



const Home = () => {
  const {data} = useFetch<IResponse>("/recipes", {limit: 10, skip: 0})
  return (
    <div className="">
      <ProductView data={data?.recipes} title='New recipes'/>
    </div>
  );
};

export default memo(Home);