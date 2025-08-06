import { Route, Switch } from 'wouter';
import ChatDashboard from '@/pages/chat-dashboard';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Switch>
        <Route path="/" component={ChatDashboard} />
        <Route>
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground mb-4">Page Not Found</h1>
              <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
            </div>
          </div>
        </Route>
      </Switch>
      <Toaster />
    </div>
  );
}

export default App;