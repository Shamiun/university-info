"use client"; // This page uses hooks and user interactions.

import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { MoreHorizontal, Trash, Edit, PlusCircle } from "lucide-react";
import Link from "next/link";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/../convex/_generated/api";

export default function Page() {
  // Fetch all programs from the database
  const programs = useQuery(api.programs.getAll);
  const deleteProgram = useMutation(api.programs.deleteProgram);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [programToDelete, setProgramToDelete] = useState(null);

  const handleDelete = () => {
    if (!programToDelete) return;
    deleteProgram({ id: programToDelete._id });
    setIsDeleteDialogOpen(false);
    setProgramToDelete(null);
  };

  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                {/* Start */}
                <div className="mx-auto w-full max-w-6xl space-y-6">
                  <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-semibold">All Programs</h1>
                    <Button asChild>
                      <Link href="/dashboard/add-new">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add New Program
                      </Link>
                    </Button>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Manage Programs</CardTitle>
                      <CardDescription>
                        A list of all academic programs in your database.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Program Name</TableHead>
                            <TableHead>University</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>
                              <span className="sr-only">Actions</span>
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {programs?.map((program) => (
                            <TableRow key={program._id}>
                              <TableCell className="font-medium">
                                {program.programName}
                              </TableCell>
                              <TableCell>{program.universityName}</TableCell>
                              <TableCell>{program.location}</TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button
                                      aria-haspopup="true"
                                      size="icon"
                                      variant="ghost"
                                    >
                                      <MoreHorizontal className="h-4 w-4" />
                                      <span className="sr-only">
                                        Toggle menu
                                      </span>
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>
                                      Actions
                                    </DropdownMenuLabel>
                                    <DropdownMenuItem asChild>
                                      {/* This will link to the edit page you'll create later */}
                                      <Link
                                        href={`/dashboard/edit-program/${program._id}`}
                                      >
                                        <Edit className="mr-2 h-4 w-4" /> Edit
                                      </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      className="text-red-600"
                                      onClick={() => {
                                        setProgramToDelete(program);
                                        setIsDeleteDialogOpen(true);
                                      }}
                                    >
                                      <Trash className="mr-2 h-4 w-4" /> Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      {programs?.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                          No programs found.
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
                {/* End */}
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>

      {/* --- Delete Program Alert Dialog --- */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              <span className="font-semibold">
                {" "}
                {programToDelete?.programName}
              </span>{" "}
              program.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
}
