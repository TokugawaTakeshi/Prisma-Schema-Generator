import ProductCategory from "../BusinessRules/ProductCategory";
import Product from "../BusinessRules/Product";

import PrismaSchemaGenerator from "../../../../Source";


const ProductCategoryPrismaModelSpecification: PrismaSchemaGenerator.ModelSpecification = {
  modelName: ProductCategory.NAME,
  tableName: "product_categories",
  propertiesSpecifications: [
    {
      propertyName: ProductCategory.ID.NAME,
      columnName: "id",
      type: ProductCategory.ID.TYPE,
      isPrimaryKey: true,
      isNullable: !ProductCategory.ID.REQUIRED,
      fixedCharactersCount: ProductCategory.ID.FIXED_CHARACTERS_COUNT
    },
    {
      propertyName: ProductCategory.Name.NAME,
      columnName: "name",
      type: ProductCategory.Name.TYPE,
      isNullable: !ProductCategory.Name.REQUIRED,
      maximalCharactersCount: ProductCategory.Name.MAXIMAL_CHARACTERS_COUNT
    },
    {
      propertyName: "products",
      type: PrismaSchemaGenerator.PropertySpecification.List.TYPE,
      elementType: Product.NAME
    }
  ]
};


export default ProductCategoryPrismaModelSpecification;
