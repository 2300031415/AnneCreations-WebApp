export const processOrderProducts = async (ordersList, handler) => {
  const tasks = ordersList.flatMap(order =>
    (order.products || []).map(async product => {
      const { product_id, options } = product;
      const optionValueId = options?.[0]?.product_option_value_id;

      if (product_id && optionValueId) {
        await handler(product_id, optionValueId, product, order);
      }
    })
  );

  await Promise.all(tasks);
};