import { roleIcons } from "@/components/shared/role-icons";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { users } from "@/lib/case-study";
import { people, roleLabels } from "@/lib/people";

import { CaseSection } from "./case-section";

export function Personas() {
  return (
    <CaseSection id="users" title="Users" lede={users.intro}>
      <ul className="grid gap-6 md:grid-cols-3">
        {users.personas.map((persona) => {
          const person = people[persona.personId];
          const RoleIcon = roleIcons[persona.role];
          return (
            <li
              key={persona.personId}
              className="flex flex-col rounded-lg border border-line bg-surface"
            >
              <div className="flex items-start gap-4 p-6">
                <Avatar fullName={person.fullName} size="lg" />
                <div className="min-w-0">
                  <h3 className="type-h4">
                    {person.name}, {persona.age}
                  </h3>
                  <p className="type-body-sm text-muted">{person.title}</p>
                </div>
                {/* Labelled on every card, so a card shown alone can't pass for research. */}
                <Badge className="ml-auto">Proto-persona</Badge>
              </div>
              <div className="flex flex-1 flex-col gap-5 border-t border-line p-6">
                <p className="type-body-sm">{persona.does}</p>
                <dl className="flex flex-col gap-4 type-body-sm">
                  <div>
                    <dt className="type-label">Goal</dt>
                    <dd className="mt-1 text-muted">{persona.goal}</dd>
                  </div>
                  <div>
                    <dt className="type-label">Frustration</dt>
                    <dd className="mt-1 text-muted">{persona.frustration}</dd>
                  </div>
                </dl>
              </div>
              <p className="flex items-center gap-2 border-t border-line px-6 py-4 type-body-sm text-muted">
                <RoleIcon aria-hidden="true" className="size-4 shrink-0" />
                In the prototype: View as {roleLabels[persona.role]}
              </p>
            </li>
          );
        })}
      </ul>
    </CaseSection>
  );
}
