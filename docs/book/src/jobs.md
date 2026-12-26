# Jobs and the Scheduler

The Jobs page (`/jobs`) shows the scheduler, the schedules and every
run.

## The scheduler

A notebook's schedule is kept in the project's manifest (`myna.json`,
`jobs`), and the scheduler runs it. The Jobs page starts the scheduler as a process of
its own:

```text
crow run -i myna/scheduler.co 3800
```

It takes some seconds to start, and the page says so until its first
round; a second press then starts no second one. Every fifteen seconds
it runs the notebooks that are due, and records each run as the
schedule's. It also refreshes the dashboards that are due. It ends when
the page asks it to, or when the page has not answered for three rounds.

`crow run myna/scheduler.co` runs it without a page, until the file
`_scheduler.stop` is written in the open project's data folder.

A schedule whose notebook is gone is kept as a run that failed, with why,
and is due again after its interval.

## An app's own schedules

A flow of an app's design may start on a schedule. Build writes a program
for each (`scheduled/`) and lists them in `schedules.json` beside the
manifest, and the scheduler runs them too: on each day, on weekdays or on
the days the NYSE trades, at a time on the clock of the flow's own zone.
Each run is kept in the table `_schedule_runs`: when it ran, how long it
took, what it said, and its fault where it failed.

- A time missed while no scheduler ran is made up once, however many
  were missed.
- A time the clock passes over (02:30 on the night it goes from 02:00 to
  03:00) is due an hour later that night.
- A flow that has not ended after six hours is stopped, so that the
  others have their turn.

## One scheduler for a data folder

One scheduler works in a data folder at a time. It writes the moment to
`_scheduler.beat` there every few seconds, while a notebook runs for long
too, and a second one started there ends at once. When the server opens
another project its scheduler goes along; where that project has a
scheduler already, because its app's own server started one, it waits
until that one has ended.
