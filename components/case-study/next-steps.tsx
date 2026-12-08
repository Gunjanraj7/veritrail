import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { nextSteps } from "@/lib/case-study";

import { CaseSection } from "./case-section";
import { KeepIdsWhole } from "./keep-ids-whole";

export function NextSteps() {
  const { testPlan } = nextSteps;
  return (
    <CaseSection id="next" title="What I’d do next">
      <h3 className="type-h3">Usability test plan</h3>
      <p className="mt-3 max-w-2xl type-body text-pretty text-muted">
        {testPlan.intro}
      </p>

      <Table label="Usability test tasks" className="mt-8">
        <TableCaption srOnly>
          Usability test tasks, in session order, with what success looks like
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">Task</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>What the participant is asked</TableHead>
            <TableHead>What success looks like</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {testPlan.tasks.map((task, i) => (
            <TableRow key={task.task}>
              <TableCell verticalAlign="top" className="tabular-nums">
                {i + 1}
              </TableCell>
              <TableCell verticalAlign="top" className="whitespace-nowrap">
                {task.role}
              </TableCell>
              <TableCell verticalAlign="top" className="min-w-64">
                <KeepIdsWhole text={task.task} />
              </TableCell>
              <TableCell verticalAlign="top" className="min-w-64 text-muted">
                <KeepIdsWhole text={task.success} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div>
          <h4 className="type-h4">What I’d measure</h4>
          <p className="mt-2 type-body-sm text-pretty text-muted">
            {testPlan.measures}
          </p>
        </div>
        <div>
          <h4 className="type-h4">Hypotheses to test</h4>
          <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 type-body-sm text-muted">
            {testPlan.hypotheses.map((hypothesis) => (
              <li key={hypothesis}>{hypothesis}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="type-h3">Open questions</h3>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 type-body">
            {nextSteps.openQuestions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="type-h3">Ideas for v2</h3>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 type-body">
            {nextSteps.ideas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
        </div>
      </div>
    </CaseSection>
  );
}
