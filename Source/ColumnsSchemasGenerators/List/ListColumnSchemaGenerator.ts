import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";


export default abstract class ListColumnSchemaGenerator {

  public abstract generate(
    listPropertySpecification: PrismaSchemaGenerator.PropertySpecification.List
  ): string;

}
