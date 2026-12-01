import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Send, CalendarCheck, ClipboardList } from "lucide-react";

const stats = [
  {
    title: "Companies",
    value: "12",
    icon: Building2,
  },
  {
    title: "Applications",
    value: "8",
    icon: Send,
  },
  {
    title: "Interviews",
    value: "3",
    icon: CalendarCheck,
  },
  {
    title: "Pending Tasks",
    value: "5",
    icon: ClipboardList,
  },
];

export default function DashboardPage() {
  return (
    <div className='space-y-8'>
      {/* Welcome Section */}
      <section>
        <h1 className='text-2xl font-semibold tracking-tight'>
          Good morning! 👋
        </h1>
        <p className='mt-1 text-muted-foreground'>
          Here&apos;s an overview of your Ausbildung journey.
        </p>
      </section>

      {/* Statistics */}
      <section className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title}>
              <CardContent className='flex items-center justify-between p-6'>
                <div className='space-y-2'>
                  <p className='text-sm text-muted-foreground'>{stat.title}</p>
                  <p className='text-3xl font-semibold'>{stat.value}</p>
                </div>

                <div className='rounded-xl bg-primary/10 p-3 text-primary'>
                  <Icon size={22} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Recent Applications */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
          </CardHeader>

          <CardContent className='space-y-4'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='font-medium'>Software Developer</p>
                <p className='text-sm text-muted-foreground'>
                  Example Company · Germany
                </p>
              </div>
              <Badge variant='secondary'>Applied</Badge>
            </div>

            <div className='border-t pt-4 flex items-center justify-between'>
              <div>
                <p className='font-medium'>Fachinformatiker</p>
                <p className='text-sm text-muted-foreground'>
                  Another Company · Germany
                </p>
              </div>
              <Badge>Interview</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Upcoming Tasks */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>

          <CardContent className='space-y-3'>
            <p className='text-sm'>Prepare application documents</p>
            <p className='text-sm'>Follow up with a company</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
