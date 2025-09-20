'use client'; // This page uses state and user interactions.

import { useState, useRef } from 'react';
import { useQuery, useMutation } from "convex/react";
import { api } from "@/../convex/_generated/api";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { MoreHorizontal, PlusCircle, Trash, Edit, UploadCloud, Image as ImageIcon } from "lucide-react";

export default function Page() {
  const subjects = useQuery(api.subjects.getAllWithProgramCount);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const addSubject = useMutation(api.subjects.addSubject);
  const deleteSubject = useMutation(api.subjects.deleteSubject);

  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectFile, setNewSubjectFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);
  
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [subjectToDelete, setSubjectToDelete] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setNewSubjectFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAddNewSubject = async (event) => {
    event.preventDefault();
    if (!newSubjectName || !newSubjectFile) {
      alert("Please provide a name and select an image.");
      return;
    }

    // 1. Get a short-lived upload URL
    const postUrl = await generateUploadUrl();

    // 2. POST the file to that URL
    const result = await fetch(postUrl, {
      method: "POST",
      headers: { "Content-Type": newSubjectFile.type },
      body: newSubjectFile,
    });
    const { storageId } = await result.json();

    // 3. Save the new subject with the storageId
    await addSubject({ name: newSubjectName, storageId });

    // Reset form
    setNewSubjectName('');
    setNewSubjectFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const handleDelete = () => {
    if (!subjectToDelete) return;
    deleteSubject({ id: subjectToDelete._id, storageId: subjectToDelete.storageId });
    setIsDeleteDialogOpen(false);
    setSubjectToDelete(null);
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
                <div className="mx-auto w-full max-w-6xl space-y-6">
                  <h1 className="text-3xl font-semibold">Manage Subjects</h1>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                      <form onSubmit={handleAddNewSubject}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Add a New Subject</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Subject Name</Label>
                                    <Input id="name" placeholder="e.g., Fine Arts" value={newSubjectName} onChange={(e) => setNewSubjectName(e.target.value)} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Image</Label>
                                    <div 
                                        className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        {previewUrl ? (
                                            <img src={previewUrl} alt="Preview" className="h-full w-full object-cover rounded-lg" />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-muted-foreground">
                                                <UploadCloud className="w-8 h-8 mb-4" />
                                                <p className="mb-2 text-sm">Click to upload</p>
                                                <p className="text-xs">PNG, JPG or WEBP</p>
                                            </div>
                                        )}
                                    </div>
                                    <Input id="file-upload" ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                                </div>
                            </CardContent>
                            <div className="p-6 pt-0">
                                <Button type="submit" className="w-full">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Subject
                                </Button>
                            </div>
                        </Card>
                      </form>
                    </div>
                    <div className="lg:col-span-2">
                      <Card>
                          <CardHeader><CardTitle>Existing Subjects</CardTitle></CardHeader>
                          <CardContent>
                              <Table>
                                  <TableHeader>
                                      <TableRow>
                                          <TableHead>Subject</TableHead>
                                          <TableHead>Programs</TableHead>
                                          <TableHead><span className="sr-only">Actions</span></TableHead>
                                      </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                      {subjects?.map((subject) => (
                                          <TableRow key={subject._id}>
                                              <TableCell className="font-medium">
                                                  <div className="flex items-center gap-3">
                                                      {subject.imageUrl ? <img src={subject.imageUrl} alt={subject.name} className="h-10 w-10 rounded-md object-cover" /> : <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center"><ImageIcon/></div>}
                                                      <span>{subject.name}</span>
                                                  </div>
                                              </TableCell>
                                              <TableCell>{subject.programCount}</TableCell>
                                              <TableCell>
                                                  <DropdownMenu>
                                                      <DropdownMenuTrigger asChild><Button aria-haspopup="true" size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                      <DropdownMenuContent align="end">
                                                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                          <DropdownMenuItem className="text-red-600" onClick={() => { setSubjectToDelete(subject); setIsDeleteDialogOpen(true); }}>
                                                              <Trash className="mr-2 h-4 w-4" /> Delete
                                                          </DropdownMenuItem>
                                                      </DropdownMenuContent>
                                                  </DropdownMenu>
                                              </TableCell>
                                          </TableRow>
                                      ))}
                                  </TableBody>
                              </Table>
                          </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>{/* ... */}</AlertDialog>
    </SidebarProvider>
  );
}
