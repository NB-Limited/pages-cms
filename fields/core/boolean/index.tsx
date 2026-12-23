import { z } from "zod";
import { Field } from "@/types/field";
import { EditComponent } from "./edit-component";
import { ViewComponent } from "./view-component";

const schema = (field: Field) => {
  let zodSchema = z.coerce.boolean();

  // Zod 4 rejects a missing key here, a required boolean falls back to false.
  return field.required ? zodSchema.default(false) : zodSchema;
};

const defaultValue = false;
const label = "Boolean";

export { label, schema, defaultValue, EditComponent, ViewComponent };