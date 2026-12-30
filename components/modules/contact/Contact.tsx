"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { BorderBeam } from "../../../components/ui/border-beam";
import { Button } from "../../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../components/ui/form";
import { Input } from "../../../components/ui/input";
import { Textarea } from "../../../components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name is required.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters long.",
  }),
});

const Contact = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      toast.error("Contact form is not configured yet.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("access_key", accessKey);
      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("message", values.message);

      // Send data to Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (result.success) {
        toast.success("Message sent successfully!");
        form.reset();
      } else {
        toast.error("Failed to send message. Try again.");
        console.error(result);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };
  return (
    <section
      id="contact"
      className="relative px-4 sm:px-6 lg:px-8 py-20 lg:py-28 max-w-[1400px] mx-auto"
    >
      {/* Heading */}
      <div className="text-center mb-12 space-y-3">
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight">
          Get in{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Touch
          </span>
        </h2>
        <p className="text-base sm:text-lg lg:text-[19px] text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          I&apos;d love to hear from you! Whether you have a project, opportunity,
          or question, feel free to drop a message.
        </p>
      </div>

      {/* Contact Content */}
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Contact Info */}
        <Card className="relative rounded-3xl bg-card/65 backdrop-blur-xl py-6 shadow-md border border-border/60">
          <BorderBeam duration={6} size={150} className="via-cyan-500" />
          <CardHeader>
            <CardTitle className="text-[22px] lg:text-2xl font-bold">
              Contact Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-base lg:text-lg text-muted-foreground mt-4">
            <div className="flex items-center gap-3.5">
              <Mail className="text-cyan-500 shrink-0" />
              <span>mahabubalam407557@gmail.com</span>
            </div>
            <div className="flex items-center gap-3.5">
              <Phone className="text-cyan-500 shrink-0" />
              <span>+966567065181</span>
            </div>
            <div className="flex items-center gap-3.5">
              <MapPin className="text-cyan-500 shrink-0" />
              <span>Dammam, Saudi Arabia</span>
            </div>
          </CardContent>
        </Card>

        {/* Contact Form */}
        <Card className="rounded-3xl bg-card/65 backdrop-blur-xl shadow-md border border-border/60 py-6">
          <CardHeader>
            <CardTitle className="text-[22px] lg:text-2xl font-bold">
              Send Message
            </CardTitle>
          </CardHeader>
          <CardContent className="mt-4">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Your Name"
                          className="bg-background/70 border-border/70 h-11"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Your Email"
                          className="bg-background/70 border-border/70 h-11"
                        />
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
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Your Message"
                          className="bg-background/70 border-border/70 min-h-[150px]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 text-base font-semibold rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white hover:opacity-95"
                >
                  Send Message
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
