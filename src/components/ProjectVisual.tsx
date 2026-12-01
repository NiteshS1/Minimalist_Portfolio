import {
  Activity,
  ArrowDown,
  ArrowRight,
  Bell,
  Box,
  Check,
  ChevronDown,
  CircleDollarSign,
  Command,
  Database,
  Globe,
  Image,
  Layers,
  LayoutGrid,
  Mail,
  MoreHorizontal,
  Search,
  Send,
  Server,
  Settings,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";

/** Stylized, illustrative views of each project's domain, rather than product screenshots. */
export function ProjectVisual({ variant }: { variant: number }) {
  if (variant === 0)
    return (
      <div className="visual visual-platform" aria-hidden="true">
        <div className="mock-platform">
          <div className="platform-sidebar">
            <div className="platform-logo">
              <Layers size={17} />
              gtsetu
              <span />
            </div>
            <span className="platform-workspace">
              <span>G</span>Workspace
              <ChevronDown size={10} />
            </span>
            <div className="platform-menu">
              <span className="platform-menu-active">
                <LayoutGrid />
                Overview
              </span>
              <span>
                <Users />
                Customers
              </span>
              <span>
                <Box />
                Products
              </span>
              <span>
                <CircleDollarSign />
                Payments
              </span>
              <span>
                <Workflow />
                Workflows
              </span>
            </div>
            <span className="platform-settings">
              <Settings size={11} /> Settings
            </span>
          </div>
          <div className="platform-main">
            <div className="platform-topbar">
              <span>Workspace / Overview</span>
              <div>
                <Search size={11} />
                <Bell size={11} />
                <span className="mock-avatar">N</span>
              </div>
            </div>
            <div className="platform-content">
              <div className="platform-greeting">
                <div>
                  <h4>Your workspace, connected.</h4>
                  <p>Here’s what’s happening with your business.</p>
                </div>
                <span className="mock-date">
                  This month <ChevronDown size={9} />
                </span>
              </div>
              <div className="platform-stats">
                <div>
                  <span>Total revenue</span>
                  <strong>₹2,48,500</strong>
                  <small>↗ 12.8% this month</small>
                </div>
                <div>
                  <span>Active customers</span>
                  <strong>1,284</strong>
                  <small>↗ 8.2% this month</small>
                </div>
                <div>
                  <span>Orders processed</span>
                  <strong>356</strong>
                  <small>↗ 16.4% this month</small>
                </div>
              </div>
              <div className="platform-chart">
                <div>
                  <span>Revenue overview</span>
                  <MoreHorizontal size={13} />
                </div>
                <div className="bar-chart">
                  {[38, 53, 45, 67, 51, 73, 62, 86, 70, 81, 76, 98].map((height, i) => (
                    <span key={i} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <div className="chart-months">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Dec</span>
                </div>
              </div>
              <div className="platform-activity">
                <span>
                  <span className="mock-avatar">PT</span>
                  <span>
                    New payment received<small>Patil Traders</small>
                  </span>
                </span>
                <strong>
                  ₹12,400 <Check size={10} />
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  if (variant === 1)
    return (
      <div className="visual visual-builder" aria-hidden="true">
        <div className="builder-window">
          <div className="mock-window-bar">
            <span>
              <i />
              <i />
              <i />
            </span>
            <span>
              <Globe size={10} /> canvas / editor
            </span>
            <span className="publish-pill">
              Publish <ArrowRight size={9} />
            </span>
          </div>
          <div className="builder-body">
            <div className="builder-tools">
              <Command />
              <LayoutGrid />
              <Image />
              <Layers />
              <Settings />
            </div>
            <div className="builder-canvas">
              <div className="canvas-navigation">
                <span>form & field</span>
                <span>Objects &nbsp; Studio &nbsp; Journal</span>
              </div>
              <div className="canvas-heading">
                Everyday objects.
                <br />
                Extraordinary living.
              </div>
              <div className="canvas-objects">
                <div className="ceramic ceramic-vase" />
                <div className="ceramic ceramic-bowl" />
                <div className="ceramic ceramic-small" />
              </div>
              <div className="canvas-caption">
                <span>Considered. Crafted. Collected.</span>
                <span>
                  Explore collection <ArrowRight size={10} />
                </span>
              </div>
              <div className="canvas-selection">
                <span>Section</span>
              </div>
            </div>
            <div className="builder-properties">
              <span>Properties</span>
              <small>Layout</small>
              <div />
              <small>Spacing</small>
              <div className="property-grid">
                <i>24</i>
                <i>24</i>
              </div>
              <small>Background</small>
              <div className="property-color">
                <i /> #E9E8E0
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  if (variant === 2)
    return (
      <div className="visual visual-email" aria-hidden="true">
        <div className="email-diagram">
          <div className="diagram-request">
            <span className="diagram-icon">
              <Server size={20} />
            </span>
            <span>Application</span>
          </div>
          <div className="diagram-connector">
            <span />
            <ArrowRight size={13} />
          </div>
          <div className="queue-node">
            <div>
              <Workflow size={17} />
              <span>Message queue</span>
              <span className="queue-live" />
            </div>
            <div className="queue-messages">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <small>RabbitMQ</small>
          </div>
          <div className="diagram-connector">
            <span />
            <ArrowRight size={13} />
          </div>
          <div className="diagram-request">
            <span className="diagram-icon worker-icon">
              <Mail size={20} />
            </span>
            <span>Go worker</span>
          </div>
        </div>
        <div className="email-log">
          <div>
            <span className="log-dot" />
            <span>email-worker</span>
            <span>Live</span>
          </div>
          <p>
            <span>14:32:08</span>
            <Check size={11} />
            <span>account.verify</span>
            <strong>delivered</strong>
          </p>
          <p>
            <span>14:32:09</span>
            <Check size={11} />
            <span>password.reset</span>
            <strong>delivered</strong>
          </p>
          <p>
            <span>14:32:11</span>
            <Check size={11} />
            <span>welcome.email</span>
            <strong>delivered</strong>
          </p>
        </div>
      </div>
    );

  return (
    <div className="visual visual-expense" aria-hidden="true">
      <div className="expense-window">
        <div className="expense-header">
          <span>
            <Activity size={15} />
            Expense analyzer
          </span>
          <span className="mock-date">
            Overview <ChevronDown size={10} />
          </span>
        </div>
        <div className="expense-main">
          <div className="expense-total">
            <span>Total expenses</span>
            <strong>
              ₹18,240<span>.00</span>
            </strong>
            <small>
              <ArrowDown size={11} /> 8.4% vs. last month
            </small>
            <div className="expense-bars">
              {[30, 52, 39, 70, 45, 80, 65, 45, 65, 88, 50, 72, 48, 85, 57, 72, 40, 55].map(
                (height, i) => (
                  <i key={i} style={{ height: `${height}%` }} />
                ),
              )}
            </div>
          </div>
          <div className="expense-categories">
            <span>By category</span>
            <div className="expense-donut">
              <span>
                Monthly
                <br />
                <strong>spending</strong>
              </span>
            </div>
            <div className="donut-legend">
              <span>Living</span>
              <span>Food</span>
              <span>Other</span>
            </div>
          </div>
        </div>
        <div className="expense-api">
          <span>
            <Database size={10} /> REST API
          </span>
          <span>
            <span className="status-dot" /> Healthy
          </span>
          <span>42ms avg.</span>
        </div>
      </div>
    </div>
  );
}
