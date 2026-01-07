import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Check, Send } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

const applySchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  contactName: z.string().min(2, 'Contact name is required'),
  role: z.string().min(2, 'Role is required'),
  email: z.string().email('Valid email is required'),
  linkedinUrl: z.string().url('Valid LinkedIn URL is required').refine(
    (url) => url.includes('linkedin.com'),
    'Must be a LinkedIn profile URL'
  ),
  phone: z.string().optional(),
  industry: z.enum(['propFirm', 'brokerExchange', 'cryptoCasino', 'other']),
  companySize: z.string().min(1, 'Company size is required'),
  currentVolume: z.string().optional(),
  message: z.string().optional()
});

type ApplyFormData = z.infer<typeof applySchema>;

export default function Apply() {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
    defaultValues: {
      companyName: '',
      contactName: '',
      role: '',
      email: '',
      linkedinUrl: '',
      phone: '',
      industry: 'propFirm',
      companySize: '',
      currentVolume: '',
      message: ''
    }
  });

  const submitMutation = useMutation({
    mutationFn: async (data: ApplyFormData) => {
      return apiRequest('POST', '/api/access-requests', data);
    },
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: () => {
      toast({
        title: 'Submission failed',
        description: 'Please try again or contact us directly.',
        variant: 'destructive'
      });
    }
  });

  const onSubmit = (data: ApplyFormData) => {
    submitMutation.mutate(data);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-black pt-24 pb-16 font-body flex items-center justify-center">
        <div className="fixed inset-0 pointer-events-none z-0">
          <div
            className="w-full h-full opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center max-w-md px-4"
        >
          <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-cyan-400" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-4">
            Request Received
          </h1>
          <p className="text-white/60">
            Thank you for your interest in Dayrade. Our partnerships team will review your application and reach out within 2 business days.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-24 pb-16 font-body">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="w-full h-full opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tight">
            REQUEST ACCESS
            <span className="block text-xl md:text-2xl font-mono font-normal text-cyan-400 mt-4 tracking-widest uppercase">
              Join the Dayrade Network
            </span>
          </h1>
          <p className="text-white/40 max-w-lg mx-auto">
            Complete this form to request access to our full platform demo, deep-dive materials, and partnership discussion.
          </p>
        </div>

        <Card className="bg-white/5 border-white/10 p-6 sm:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="contactName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">Your Name</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-white/5 border-white/10 text-white" data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">Your Role</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g., CEO, Head of Marketing" className="bg-white/5 border-white/10 text-white" data-testid="input-role" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">Company Name</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-white/5 border-white/10 text-white" data-testid="input-company" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="linkedinUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">LinkedIn Profile URL</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="https://linkedin.com/in/yourname" className="bg-white/5 border-white/10 text-white" data-testid="input-linkedin" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" className="bg-white/5 border-white/10 text-white" data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">Phone (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-white/5 border-white/10 text-white" data-testid="input-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="industry"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">Industry</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-industry">
                            <SelectValue placeholder="Select industry" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="propFirm">Prop Trading Firm</SelectItem>
                          <SelectItem value="brokerExchange">Broker / Exchange</SelectItem>
                          <SelectItem value="cryptoCasino">Crypto Casino / Prediction Market</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="companySize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60">Company Size</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-size">
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1-10">1-10 employees</SelectItem>
                          <SelectItem value="11-50">11-50 employees</SelectItem>
                          <SelectItem value="51-200">51-200 employees</SelectItem>
                          <SelectItem value="201-1000">201-1000 employees</SelectItem>
                          <SelectItem value="1000+">1000+ employees</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="currentVolume"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60">Monthly Trading Volume / User Base (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} className="bg-white/5 border-white/10 text-white" placeholder="e.g., $10M monthly volume, 50K active users" data-testid="input-volume" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60">What interests you most about Dayrade? (Optional)</FormLabel>
                    <FormControl>
                      <Textarea {...field} className="bg-white/5 border-white/10 text-white resize-none" rows={4} data-testid="textarea-message" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold"
                disabled={submitMutation.isPending}
                data-testid="button-submit"
              >
                {submitMutation.isPending ? 'Submitting...' : 'Submit Request'}
                <Send className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </Form>
        </Card>

        <p className="text-white/30 text-xs text-center mt-6">
          By submitting, you agree to be contacted by our partnerships team. We respect your privacy and will never share your information.
        </p>
      </div>
    </div>
  );
}
