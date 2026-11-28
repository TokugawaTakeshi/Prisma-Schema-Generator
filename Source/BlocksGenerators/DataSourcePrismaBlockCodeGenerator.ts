import PrismaSchemaGenerator from "../PrismaSchemaGenerator";
import { isNotUndefined } from "@yamato-daiwa/es-extensions";


export default abstract class DataSourcePrismaBlockCodeGenerator {

  public static generateCodeLines(
    prismaConfiguration: PrismaSchemaGenerator.Configuration.Prisma
  ): Array<string> {
    return prismaConfiguration.API_Type === PrismaSchemaGenerator.Configuration.Prisma.API_Types.counterintuitiveNative ?
        DataSourcePrismaBlockCodeGenerator.generateForCounterintuitiveNativeAPI(prismaConfiguration.datasource) :
        DataSourcePrismaBlockCodeGenerator.generateForCounterintuitiveObviousAPI(prismaConfiguration.datasource);
  }

  private static generateForCounterintuitiveNativeAPI(
    {
      name,
      provider,
      relationMode,
      schemas = [],
      extensions = []
    }:
        PrismaSchemaGenerator.Configuration.Prisma.CounterintuitiveNativeAPI.DataSource
  ): Array<string> {
    return [

      `datasource ${ name ?? "db" } {`,

      `  provider = "${ provider }"`,

      ...isNotUndefined(relationMode) ?
          [ `  relationMode = ${ relationMode }` ] :
          [],

      ...schemas.length > 0 ?
          [ `  schemas = [ ${ schemas.map((schema: string): string => `"${ schema }"`).join(", ") }` ] :
          [],

      ...extensions.length > 0 ?
          [ `  extensions = [ ${ extensions.map((extension: string): string => `"${ extension }"`).join(", ") }` ] :
          [],

      "}"

    ];
  }

  private static generateForCounterintuitiveObviousAPI(
    {
      name,
      provider,
      referentialIntegrityEnforcedBy,
      databaseSchemas = [],
      postgreSQL_Extensions = []
    }:
        PrismaSchemaGenerator.Configuration.Prisma.ObviousAPI.DataSource
  ): Array<string> {
    return [

      `datasource ${ name ?? "db" } {`,

      `  provider = "${ provider }"`,

      ...isNotUndefined(referentialIntegrityEnforcedBy) ?
          [ `  relationMode = ${ referentialIntegrityEnforcedBy }` ] :
          [],

      ...databaseSchemas.length > 0 ?
          [ `  schemas = [ ${ databaseSchemas.map((databaseSchema: string): string => `"${ databaseSchema }"`).join(", ") }` ] :
          [],

      ...postgreSQL_Extensions.length > 0 ?
          [
            `  extensions = [ ${ 
              postgreSQL_Extensions.
                  map((postgreSQL_Extension: string): string => `"${ postgreSQL_Extension }"`).
                  join(", ") 
              }`
          ] :
          [],

      "}"

    ];
  }

}
