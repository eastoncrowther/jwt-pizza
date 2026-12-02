# Incident: 2026-12-02 15-50-19

## Summary

Between 15:50:19 and 15:55:23 UTC (08:50–08:55 MST) on 2026-12-02, every pizza order placed through the JWT Pizza Service failed. Diners received an HTTP 500 ("Failed to fulfill order at factory") instead of their pizza. The failures were caused by the upstream JWT Pizza Factory, which began rejecting all of our order requests with `500 "chaos monkey"` as part of a scheduled chaos test. No code or configuration change on our side triggered the event.

The event was detected by a Grafana alert on pizza creation failures, which paged the on-call engineer through Grafana IRM by email and mobile push. The on-call engineer acknowledged the page, used the Factory Logs to identify the failing dependency and its support report URL, and followed that URL to report the problem. This ended the failures. This was a high-severity incident for ordering: 100% of order attempts failed for about 5 minutes. All other functionality (menu, login, franchise management) was unaffected.

No support tickets or external reports were raised; the issue was caught by monitoring alone.

## Detection

The incident was detected by the **JWT Pizza Factory Failures** Grafana alert rule:

- Query: `sum(increase(pizza_creation_failures_total{source="jwt-pizza-service"}[5m]))`
- Condition: above 0, pending period 1m, evaluated every 1m
- Contact point: Grafana IRM integration "JWT Pizza" → escalation chain "JWT Pizza" → notify the on-call engineer (email, then mobile push)

The rule went **Pending at 15:51:20** (about 1 minute after the first failure) and **Firing at 15:52:20**. IRM opened alert group #9 at 15:52:57, emailed the on-call engineer at 15:52:58, and sent a mobile push at 15:53:03. Time from first failure to page was about **2.5 minutes**.

The more general **JWT Pizza Chaos** rule (5xx response rate above 15%) did **not** fire. Traffic was light (about one order every 50 seconds among roughly 25 requests a minute), so one failed order a minute was only about 4% of requests. This confirms that a dependency-specific rule is needed for the factory, rather than relying on the overall error rate.

**How to cut time to detection in half:** most of the 2.5 minutes came from the 1-minute pending period plus the 1-minute evaluation interval. Because normal traffic produces zero factory failures, the pending period could be reduced to 0s and the evaluation interval to 30s. That would page within about 30–60 seconds of the first failure, at a small risk of paging on a single transient failure.

## Impact

For about 5 minutes, between 15:50:19 and 15:55:23 UTC on 12/02/26, the Pizza Factory rejected every order, and JWT Pizza users could not buy pizza.

- **6 orders failed** (15:50:19, 15:51:09, 15:52:00, 15:52:51, 15:53:42, 15:54:32 UTC). Every order attempt during the window failed (100% of ordering), and diners received HTTP 500.
- Sales dropped to zero for the duration (see the Pizzas / minute panel). No revenue was recorded for the failed orders.
- All other endpoints (menu, authentication, franchise and user management) continued to return normally, and service latency, CPU and memory stayed normal.
- 0 support tickets and 0 social media posts were submitted.

## Timeline

All times are UTC (MST = UTC−7).

**Preparation (evening of 2026-12-01 MST; times below are 2026-12-02 UTC)**

- _01:30_ – Deployed HTTP response status metrics (`http_responses_total` by 2xx/3xx/4xx/5xx) and an admin-only chaos endpoint to the JWT Pizza Service.
- _01:40–02:20_ – Created the Grafana IRM integration, escalation chain and alert rules (see [Changes made](#changes-made-to-alerting-and-monitoring)). Tested the full path (rule → IRM → email) with a demo alert and with self-injected chaos.
- _02:36–02:53_ – Tuned noisy alerts: the traffic simulator's deliberate failures and a deployment overlap had caused false pages.
- _03:06_ – Moved traffic simulation to a scheduled GitHub Actions workflow covering 14:45–22:30 UTC on 12/02, and initiated chaos on the Pizza Factory vendor dashboard.

**Incident (2026-12-02)**

- _14:45:46_ – Traffic simulation workflow started manually against production (the 14:45 scheduled run had not started on time).
- _15:49:28_ – Last successful factory order before the incident.
- _15:50:19_ – **First failure.** The Pizza Factory returns `500 {"message":"chaos monkey","reportUrl":"…/report/3891vuge"}` for an order. Every order after this fails the same way.
- _15:51:20_ – Alert "JWT Pizza Factory Failures" goes Pending (2 failures in 5m).
- _15:52:20_ – Alert fires (3 failures in 5m).
- _15:52:57_ – IRM alert group #9 opens on route "default" with escalation chain "JWT Pizza".
- _15:52:58_ – Email page sent to the on-call engineer (delivered 15:52:59).
- _15:53:03_ – Mobile push page sent (delivered 15:53:04).
- _15:54:31_ – On-call engineer **acknowledges** the alert group.
- _15:54:32_ – Last failed order.
- _~15:55_ – After finding the `chaos monkey` error and `reportUrl` in the Factory Logs, the on-call engineer opens the report URL, which ends the chaos.
- _15:55:23_ – **First successful order after the incident.** Ordering is restored, and every order since has succeeded.
- _15:56:35_ – IRM alert group #9 **resolved**.
- _16:00:20_ – Grafana rule returns to Normal once the 5-minute failure window clears.
- _17:15_ – Traffic simulation stopped and the traffic workflow disabled after the incident was confirmed resolved.

## Response

The on-call engineer (Easton Crowther) was paged by email at 15:52:58 UTC and by mobile push at 15:53:03 UTC, and acknowledged the IRM alert group at 15:54:31 UTC, about 1.5 minutes after the page.

The engineer began on the alert rule's summary ("pizza creation failures in the last 5m — check factory logs"), then:

1. Opened the **Pizzas / minute** panel, which showed sales dropping to zero and creation failures rising from 15:50.
2. Opened the **Factory Logs** panel (Loki: `{component="jwt-pizza-service", type="factory"}`). Every order since 15:50:19 had `statusCode: 500` with response body `{"message":"chaos monkey","reportUrl":"https://pizza-factory.cs329.click/api/support/<vendor key>/report/3891vuge"}`. Orders before 15:50 had succeeded.
3. Confirmed that the JWT Pizza Service itself was healthy: normal latency, CPU and memory, other endpoints returning 200, and the requests being sent to the factory were well formed (single-pizza orders).

There were no delays or escalations. The failing component and the remedy were both visible in the first log line inspected.

## Root cause

The JWT Pizza Factory, an external dependency the service calls to fulfill every order, began rejecting all order requests from our vendor account with HTTP 500 `"chaos monkey"`. This was the scheduled chaos test initiated from the Pizza Factory vendor dashboard.

JWT Pizza has no fallback for factory failures: the order router forwards each order to the factory and returns 500 to the diner when the factory fails. A failure of the factory is therefore a complete ordering outage. No defect in the JWT Pizza code caused the incident, and no code change was needed to resolve it.

## Resolution

The failing factory response included a support `reportUrl`. Opening that URL reported the problem to the Pizza Factory and ended the chaos. The next order, at 15:55:23 UTC, succeeded, and all orders since have succeeded. The engineer confirmed recovery in the Factory Logs (status 200 again) and the Pizzas / minute panel (sales resumed, failures back to zero), then resolved IRM alert group #9 at 15:56:35. The Grafana rule returned to Normal at 16:00:20.

**Time to mitigate:** about 5 minutes from first failure, and about 2.5 minutes from the page. **How to cut it in half:** page sooner (see Detection), and put the factory's `reportUrl` into the alert notification itself, for example by adding a Loki query for the latest factory error to the alert summary. The responder could then act straight from the page without opening the dashboard.

## Prevention

This was the first production incident for this service, so no earlier incidents share this root cause. The same class of failure (the Pizza Factory dependency failing) was rehearsed on 2026-12-01 using the service's own chaos endpoint and by ordering more than 20 pizzas, which the factory rejects. Those rehearsals are why a factory-specific alert was in place and caught this incident even though the overall error-rate alert did not.

## Action items

1. **Done:** keep the dependency-specific "JWT Pizza Factory Failures" alert at "any failure in 5 minutes". It caught this incident; the generic 5xx-rate alert did not.
1. Reduce the Factory Failures pending period from 1m to 0s and the evaluation interval to 30s, to page within about a minute.
1. Include the factory's `reportUrl` (or a direct link to the Factory Logs panel) in the alert notification so the responder can act from the page.
1. Add a per-instance label (for example, the ECS task ID) to service metrics. During deployments, the old and new tasks report under the same labels, which looks like counter resets and caused false Factory Failures and Auth Failures pages on 2026-12-01. Until then, avoid deploying during on-call windows, and use `[skip ci]` for commits that don't need a deploy.
1. Consider a user-facing fallback when the factory is down (a clear "ordering temporarily unavailable" message, or queuing orders for retry) instead of a generic 500.

## Changes made to alerting and monitoring

The alerts **did** trigger for this chaos, so no alert rule changes were needed after the incident. The following changes were made while preparing for the chaos test (2026-12-01). All rules are in folder "JWT Pizza", evaluation group `jwt-pizza` (every 1m), and route to the "JWT Pizza IRM" contact point.

**Metrics and dashboards**

- Added `http_responses_total` metrics by status class (2xx/3xx/4xx/5xx) to the service.
- Added an "Error Rate (5xx %)" panel to the JWT Pizza Service dashboard.

**On-call (Grafana IRM)**

- Created the "JWT Pizza" Grafana Alerting integration and its contact point "JWT Pizza IRM".
- Created the escalation chain "JWT Pizza": notify the on-call engineer.
- Set the engineer's notification rules to email, then mobile push (IRM mobile app connected).

**Alert rules created**

| Rule | Fires when | Pending |
| --- | --- | --- |
| JWT Pizza Chaos | 5xx responses above 15% of all responses | 1m |
| JWT Pizza Factory Failures | any pizza creation failure in 5m | 1m |
| JWT Pizza Factory Latency High | average factory latency above 2000 ms | 2m |
| JWT Pizza Service Latency High | average service latency above 500 ms | 2m |
| JWT Pizza CPU High | CPU above 80% | 5m |
| JWT Pizza Memory High | memory above 85% | 5m |
| JWT Pizza Service Down | no metrics received for 2m (no data = alerting) | 2m |
| JWT Pizza Unhandled Errors | any unhandled error log with status ≥ 500 in 2m (Loki) | 0s |
| JWT Pizza Auth Failures Spike | more than 50 failed logins in 5m | 2m |

**Tuning to remove false alarms**

- **JWT Pizza Chaos:** threshold raised from 5% to 15%. With light traffic, a single deliberate failure could push the 1-minute 5xx rate near 5%.
- **JWT Pizza Unhandled Errors:** narrowed from all unhandled-error logs to status ≥ 500. The traffic simulator's deliberate bad logins produce about 12 "unknown user" 404 errors every 5 minutes, which paged immediately.
- **JWT Pizza Factory Failures:** temporarily raised to "more than 3 in 5m" while the traffic simulator's "hungry diner" (a deliberate 22-pizza order every 5 minutes) was producing one factory failure per 5 minutes. After the hungry diner was made opt-in (`--hungry` flag in `generatePizzaTraffic.sh`), the threshold was returned to "any failure", which is what caught this incident.

**Traffic simulation**

- `generatePizzaTraffic.sh`: the hungry diner now runs only with `--hungry`, so normal traffic produces no factory failures.
- Added a GitHub Actions workflow (`.github/workflows/traffic.yml`) that runs the traffic simulator against production on GitHub's runners, scheduled to cover 14:45–22:30 UTC on 2026-12-02, so traffic did not depend on a laptop staying awake. On the day, the run was started manually at 14:45 UTC when the scheduled run was late, and stopped at 17:15 UTC after the incident was resolved.
