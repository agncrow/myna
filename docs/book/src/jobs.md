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
